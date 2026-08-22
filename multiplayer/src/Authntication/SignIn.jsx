import { useState } from "react"
import api from "../axios/axios"
import { useMutation } from "@tanstack/react-query"

const handleUser = async(user) =>{
const response = await api.post("/auth/signIn",user);
console.log( response.data);

}

export const SingIn = () =>{
 const[user,setuser] = useState({
 email:"",
 password:""   
 })    

 const mutation =  useMutation({
    mutationKey: ["user"],
    mutationFn: handleUser,
 })

 const handleSubmit = (e) =>{
 e.preventDefault();
 mutation.mutate(user)
 }

 

return(
<main>
<form onSubmit={handleSubmit}>
<input type="text" placeholder="Enter your Email" value={user.email} onChange={(e) =>setuser((prev)=> ({...prev,email:e.target.value}))}/>
<input type="text" placeholder="Enter your password" value={user.password} onChange={(e) => setuser((prev) => ({...prev,password:e.target.value}))}/>
<button type="submit">Submit</button> 
</form>    
</main>    
)    
}