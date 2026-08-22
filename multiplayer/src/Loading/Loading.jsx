import { Html, useProgress } from "@react-three/drei"

export const Loading = () =>{
const {progress} = useProgress() 
return(
<Html fullscreen>  
<main className="Loading">
<section className="imageSection">
<img src="orion.png" alt="" />   
</section>

<footer className="Loadingfooter">
<div>
<dd
style={{width: `${progress}%`}}
></dd>    
</div>
<h1>{progress.toFixed(1)}%</h1>   
</footer>
</main>    
</Html>  
)    
}