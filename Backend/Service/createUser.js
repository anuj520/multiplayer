import authModel from "./../model/auth.model.js"
const createUser = async({email,password,firstname,lastname,gender}) =>{
if (!email || !password || !firstname || !lastname || !gender) {
 throw new Error("All filed is required")   
}    
try {
const user = await authModel.create({
email,password,firstname,lastname,gender
})    
return user
} catch (error) {
    console.log("createUser",error);   
}
}

export default createUser