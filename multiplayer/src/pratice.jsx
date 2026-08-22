import { Environment,OrbitControls, useTexture } from "@react-three/drei";
import { Canvas, useLoader } from "@react-three/fiber";
import {motion,AnimatePresence, useAnimate, useAnimation} from "framer-motion"
import { useState } from "react"
import * as THREE from "three"


export const Pratices = () =>{
const controls = useAnimation();

  const startAnimation = () => {
    controls.start({
      x: 200,
      transition: { duration: 1 }
    });
  };

//   return (
//     <>
//       <motion.button 
//        drag
//        whileDrag={{scale:1.2}}
//       onClick={startAnimation}>Start</motion.button>

//       <motion.div 
//       whileFocus={{scale:1.3}}
//       animate={controls} style={{width:"250px",height:"250px",border:"1px solid #fff",background:"red"}}>
//         Box
//       </motion.div>
//     </>
//   )   

const texture = useLoader(THREE.TextureLoader,"orion.png")

return(
<Canvas dpr={[1,2]} style={{width:"100vw",height:"100vh"}}>
<mesh>
<boxGeometry args={[10,10,10,10]}/>
<meshStandardMaterial  map={texture}/>    
</mesh>
<Environment preset="sunset"/>    
<OrbitControls enableDamping={true}/>    
</Canvas>    
)
}