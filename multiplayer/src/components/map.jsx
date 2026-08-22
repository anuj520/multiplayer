import { useAnimations, useGLTF } from "@react-three/drei"
import { useEffect } from "react"
import * as  THREE from "three"
export const Map = () =>{
const {scene,animations} = useGLTF("./s.glb")  
const{actions,mixer} = useAnimations(animations,scene);

console.log(actions);


useEffect(()=>{
if(!actions) return;
const mainActions = [
"Circle.002Action",
"Circle.003Action.003",
"Circle.004Action.002",
"Circle.004Action.003",
"Circle.006Action",
"Circle.007Action"
]

mainActions.forEach(action =>{
 const act = actions[action]
 if (act) {
  act.reset,
   act.setLoop(THREE.LoopRepeat, Infinity)
 act.fadeIn(.1),
 act.play()

 } 
})

},[actions])


  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.material.side = THREE.DoubleSide
      }
    })
  }, [scene])

return(
<primitive object={scene} scale={1}/>  
)  
}

useGLTF.preload("./s.glb")