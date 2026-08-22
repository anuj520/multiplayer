import { useState } from "react"
import api from "../axios/axios"
import { useMutation } from "@tanstack/react-query";

const handleUser = async(user) =>{
const response = await api.post("/auth/singUp",user);
console.log(response);
}

export const SingUp = () =>{
const[user,setuser] = useState({
email:"",
password:"",
firstname:"",
lastname:"",
gender:""    
})

const mutation = useMutation({
mutationKey: ["user"], 
mutationFn: handleUser   
})

const handleSubmit = (e) =>{
e.preventDefault();
mutation.mutate(user)
}

return(
<main>
<form onSubmit={handleSubmit}>
<input type="text" placeholder="Enter your first name" value={user.firstname} onChange={(e)=>setuser((prev)=> ({...prev,firstname:e.target.value}))}/>
<input type="text" placeholder="Enter your Last name"value={user.lastname} onChange={(e)=>setuser((prev)=>({...prev,lastname:e.target.value}))}/>
<input type="email" placeholder="Enter you email" value={user.email} onChange={(e)=>setuser((prev)=>({...prev,email:e.target.value}))}/>
<input type="password" placeholder="password" value={user.password} onChange={(e)=> setuser((prev) =>({...prev,password:e.target.value}))}/>
<select name="gender" value={user.gender} onChange={(e)=>setuser((prev)=> ({...prev,gender:e.target.value}))}>
<option>Gender</option>
<option value="male">male</option>
<option value="female">female</option>
<option value="other">other</option>
</select>
<button type="submit">Submit</button>   
</form>    
</main>    
)    
}