import {Schema,model} from "mongoose";
import JWT from "jsonwebtoken";
import bcryptJs from "bcryptJs"

const authSchema = new Schema({
 email:{
    type:String,
    required:true,
 },
 password:{
   type:String,
   required:true,
   select:false
 },
firstname:{
  type:String,
  required:true  
},
lastname:{
    type:String,
},
gender:{
 type:String   
}
},{timestamps:true})

authSchema.methods.genrateToken = function(){
 const token = JWT.sign({email:this.email},process.env.JWT_SCRIPT || "hello")
 return token   
}

authSchema.methods.comparePassword = async function (password){
 const results = await bcryptJs.compare(password,this.password)   
 return results
}

authSchema.statics.hashPassword = async function (password) {
return await bcryptJs.hash(password,10)    
}

const User = new model("auth",authSchema)

export default User