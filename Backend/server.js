import express from "express";
import cors from "cors"
import connection from "./DB/db.js";
import router from "./Router/SignUp.Router.js"

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use("/auth",router)

app.get("/",async(req,res) =>{
return res.status(200).json("hello Server")    
})

connection().then(()=>{
 app.listen(PORT,() =>{
console.log(`Server Run in PORT ${PORT}`);  
})
})