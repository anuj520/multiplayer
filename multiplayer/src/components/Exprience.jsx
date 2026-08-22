import { Suspense, useEffect, useRef, useState } from "react"
import { ContactShadows, Environment, OrbitControls, PerspectiveCamera, useGLTF } from "@react-three/drei"
import { Physics, RigidBody } from "@react-three/rapier"
import {FollowCamera} from "./../followCamera"
import { Map } from "./map"
import { insertCoin, Joystick, myPlayer, onPlayerJoin } from "playroomkit"
import { Loading } from "../Loading/Loading"

export const Experience = () =>{
const[players,setPlayers] = useState([]);


const start = async() =>{
await insertCoin()
}    

useEffect(() => {
  start();

  // onPlayerJoin returns an unsubscribe function
  const unsubscribe = onPlayerJoin((state) => {
    const joystick = new Joystick(state, {
      type: "angular",
      buttons: [{ id: "Run", label: "Run" }],
    });

    const newPlayer = { state, joystick };
    state.setState("health", 100);
    state.setState("deaths", 0);
    state.setState("kills", 0);

    // Prevent duplicates by checking player ID
    setPlayers((prev) => {
      const exists = prev.find((p) => p.state.id === state.id);
      if (exists) return prev;
      return [...prev, newPlayer];
    });

    state.onQuit(() => {
      setPlayers((prev) => prev.filter((p) => p.state.id !== state.id));
    });
  });

  return () => unsubscribe(); // Cleanup
}, []); 

return(
<>
<Suspense fallback={<Loading/>}>
   {/* <ambientLight intensity={.7}/> */}
    <directionalLight position={[-60,100,-10]} castShadow intensity={112} color={"#000"}/>
       <Physics  gravity={[0,-9,0]}>
   {players.map(({ state, joystick }) => (
  <FollowCamera
    key={state.id}
    players={players}
    statePlay={state}
    userPlayer={state.id === myPlayer()?.id}
    joystick={joystick}
  />
))}
       <RigidBody type="fixed" colliders="trimesh">
          <Map/> 
       </RigidBody>
     </Physics>  
    {/* <ambientLight intensity={.2} color={"#020042FF"}/>
    <directionalLight
     position={[5, 25, -4]}
    intensity={.2}
     shadow-mapSize-width={2048}
  shadow-mapSize-height={2048}
  shadow-bias={-0.0001}
    />
    <ContactShadows
    position={[0,15,0]}
    opacity={.5}
    scale={[111,111,111]}
    blur={0}
    far={20}
    /> */}

           <OrbitControls 
        makeDefault 
        enableDamping 
        dampingFactor={0.05}
        minDistance={1} 
        maxDistance={2} 
        enablePan={false}
        maxPolarAngle={Math.PI/1.3} 
      />
    <Environment files={"w.hdr"} background={true} />
    </Suspense>
</>    
)    
}