import { validationResult } from "express-validator"
import authModel from "./../model/auth.model.js"
import createUser from "../Service/createUser.js";

const authSinup = async(req,res) =>{
 const error = validationResult(req);
 if (!error.isEmpty()) {
  return res.status(400).json({error:error.array()});  
 } 
 const{email,password,firstname,lastname,gender} = req.body;
 
 const extisEmail = await authModel.findOne({email:email})
 if(extisEmail) return res.status(400).json("email already exits")

 try {
const hashPassword = await authModel.hashPassword(password)
const user = await createUser({
email,
password:hashPassword,firstname,lastname,gender    
})
delete user._doc.password;
const token = user.genrateToken()
console.log(token);

return res.status(200).json({token,user})

 } catch (error) {
    console.log("authSinup",error);
    
 }
}

const authSignin = async(req,res) =>{
try {
 const error = validationResult(req);
 if (!error.isEmpty()) {
    res.status(400).json({error:error.array()})
 }   

const{email,password} = req.body

const isExits = await authModel.findOne({email}).select("password")

if(!isExits) return res.status(400).json("email not found")

const isMatch = await isExits.comparePassword(password)
if (!isMatch) {
    return res.status(400).json("password not match")
}    
// delete isExits._doc.password;
const token = isExits.genrateToken()
return res.status(200).json({isExits,token})

} catch (error) {
 console.log("authSignin",error);
    
}    
}


export default {authSinup,authSignin}