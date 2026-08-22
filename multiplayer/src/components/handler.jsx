import { Canvas } from "@react-three/fiber"
import { Experience } from "./Exprience"
import { useRef } from "react"

export const Handler = () =>{
const canvasRef = useRef()   
const handleFullscreen = () =>{
if (!document.fullscreenElement) {
   canvasRef.current.requestFullscreen().catch((err)=>{
      console.log(err);
   })
}else{
   document.exitFullscreen()
}
}  

return(
   <div onDoubleClick={handleFullscreen}
   style={{ width: "100vw", height: "100vh" }}
     ref={canvasRef}
   >
     <Canvas style={{ width: "100vw", height: "100vh" }}
     shadows dpr={[1,2]} >
  <Experience/>
     </Canvas>   
        </div>
)    
} 