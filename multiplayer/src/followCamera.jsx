import { useAnimations, useGLTF } from "@react-three/drei";
import { useFrame, useGraph, useThree } from "@react-three/fiber";
import { CapsuleCollider, RigidBody, vec3 } from "@react-three/rapier";
import { isHost } from "playroomkit";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { SkeletonUtils } from "three-stdlib";
import { log } from "three/src/nodes/math/MathNode.js";

export const FollowCamera = ({ statePlay,players,joystick, userPlayer, ...props }) => {
  const rb = useRef();
  const group = useRef();
  const { camera } = useThree();
  const [toggleRun, setToggleRun] = useState(true)
  

  // 1. Assets Loading & Cloning (Optimized)
  const { scene, animations } = useGLTF("./Soldier.glb");
  const clone = useMemo(() => SkeletonUtils.clone(scene), [scene]);
  const { nodes, materials } = useGraph(clone);
  const { actions } = useAnimations(animations, group);

  const [currentAction, setCurrentAction] = useState("Idle");
  const keys = useRef({});

  // persistent math objects to avoid GC (Garbage Collection)
  const walkDirection = useMemo(() => new THREE.Vector3(), []);
  const rotateAngle = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const rotateQuaternion = useMemo(() => new THREE.Quaternion(), []);
  const cameraTarget = useMemo(() => new THREE.Vector3(), []);

  const runVelocity = 6;
  const walkVelocity = 4;

  // 🎹 Input Listeners (Sirf Local Player ke liye)

    // 🎹 Keyboard Setup
  useEffect(() => {
     if (!userPlayer) return;
    const down = (e) => {
      keys.current[e.key.toLowerCase()] = true
      if (e.key === "Shift") setToggleRun((prev) => !prev)
    }
    const up = (e) => { keys.current[e.key.toLowerCase()] = false }
    window.addEventListener("keydown", down)
    window.addEventListener("keyup", up)
    return () => {
      window.removeEventListener("keydown", down)
      window.removeEventListener("keyup", up)
    }
  }, [userPlayer])


  // 🎬 Animation logic
  useEffect(() => {
    const action = actions[currentAction];
    action?.reset().fadeIn(0.2).play();
    return () => action?.fadeOut(0.2);
  }, [currentAction, actions]);

  useFrame((state) => {
    if (!rb.current) return;

    // --- CASE A: REMOTE PLAYER (Dusre Players) ---
    if (!userPlayer) {
      const pos = statePlay.getState("pos");
      const rot = statePlay.getState("rot");
      const ani = statePlay.getState("ani");

      if (pos) rb.current.setNextKinematicTranslation(pos);
      if (rot) group.current.quaternion.slerp(new THREE.Quaternion(rot.x, rot.y, rot.z, rot.w), 0.2);
      if (ani && currentAction !== ani) setCurrentAction(ani);
      return; // Remote player ke liye movement logic skip karein
    }
    

    // --- CASE B: LOCAL PLAYER (Aapka Character) ---
   const { w, a, s, d } = keys.current;

// 🎮 Playroom joystick
const joyData = joystick?.joystick;

let joyX = 0;
let joyY = 0;

if (joyData) {
  const angle = joyData.value;

  joyX = Math.sin(angle);
  joyY = Math.cos(angle);
}

const joystickActive = joystick?.joystick?.active;

const directionPressed =
  w || a || s || d || joystickActive;

// 🎮 Direction
let directionOffset = 0;

if (joystickActive) {
  directionOffset = Math.atan2(-joyX, joyY);
} else {
  directionOffset = getDirectionOffset(keys.current);
}

// 🎮 Speed
let intensity = 1;

if (joystickActive) {
  intensity = 1; // Playroom joystick full speed
}

    // 1. Animation Logic
    let play = "Idle"
    if (directionPressed) play = toggleRun ? "Run" : "Walk"
    if (currentAction !== play) setCurrentAction(play);

    if (directionPressed) {
      // 1. Calculate Rotation relative to Camera
      const rbPos = vec3(rb.current.translation());
      const angleYCameraDirection = Math.atan2(
        camera.position.x - rbPos.x,
        camera.position.z - rbPos.z
      );
      const directionOffset = getDirectionOffset(keys.current);

      rotateQuaternion.setFromAxisAngle(rotateAngle, angleYCameraDirection + directionOffset);
      group.current.quaternion.slerp(rotateQuaternion, 0.2);

      // 2. Calculate Movement
      camera.getWorldDirection(walkDirection);
      walkDirection.y = 0;
      walkDirection.normalize();
      walkDirection.applyAxisAngle(rotateAngle, directionOffset);

         const velocity = play === "Run" ? runVelocity : walkVelocity
      rb.current.setLinvel({
        x: walkDirection.x * velocity,
        y: rb.current.linvel().y,
        z: walkDirection.z * velocity,
      }, true);

      
    } else {
      rb.current.setLinvel({ x: 0, y: rb.current.linvel().y, z: 0 }, true);
    }

    // 3. Camera Smoothing
    const pos = rb.current.translation();
    cameraTarget.lerp(new THREE.Vector3(pos.x, pos.y + 2.6, pos.z), 0.1);
    state.controls?.target.copy(cameraTarget);

    

    // 4. Sync State to Network (Playroom)
    statePlay.setState("pos", rb.current.translation());
statePlay.setState("rot", {
  x: group.current.quaternion.x,
  y: group.current.quaternion.y,
  z: group.current.quaternion.z,
  w: group.current.quaternion.w
});
    statePlay.setState("ani", currentAction);


  });

  return (
    <RigidBody
      ref={rb}
      colliders={false}
      lockRotations
      position={props.position || [-80, 70, 0]}
     type={userPlayer ? "dynamic" : "kinematicPosition"}
    >
      <group ref={group} dispose={null} {...props}>
        <group rotation={[-Math.PI / 2, 0, 0]} scale={0.015}>
          <primitive object={nodes.mixamorigHips} />
          <skinnedMesh 
            geometry={nodes.vanguard_Mesh.geometry} 
            material={materials.VanguardBodyMat} 
            skeleton={nodes.vanguard_Mesh.skeleton} 
            castShadow
          />
          <skinnedMesh 
            geometry={nodes.vanguard_visor.geometry} 
            material={materials.Vanguard_VisorMat} 
            skeleton={nodes.vanguard_visor.skeleton} 
          />
        </group>
      </group>
      <CapsuleCollider args={[0.5, 0.80]} position={[0, 0.8, 0]} />
    </RigidBody>
  );
};

// Helper function for keyboard directions
function getDirectionOffset({ w, a, s, d }) {
  let offset = 0; 
  if (w) {
    if (a) offset = Math.PI / 4;
    else if (d) offset = -Math.PI / 4;
  } else if (s) {
    if (a) offset = Math.PI - Math.PI / 4;
    else if (d) offset = -Math.PI + Math.PI / 4;
    else offset = Math.PI;
  } else if (a) {
    offset = Math.PI / 2;
  } else if (d) {
    offset = -Math.PI / 2;
  }
  return offset;
}