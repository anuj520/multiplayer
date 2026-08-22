import mongoose from "mongoose"

const uri = "mongodb+srv://erroreagle790:8057892261@cluster0.ijgid.mongodb.net/Multiplayer?retryWrites=true&w=majority&appName=Cluster0"

 const connection = async() =>{
console.log("Database connect");
try {
 await mongoose.connect(uri)   
} catch (error) {
console.log("Database connection fail",error);
    
}
}

export default connection;

