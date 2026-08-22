// function handleFun(str){
// return str.split(' ').reverse().join('')
// }

// function handleFun (str){
// return Math.max(...str)
// }

// function handleFun(str){
// let obj = {}
// for(let char of str){
// obj[char] = (obj[char] || 0) +1    
// }    
// return obj
// }

// console.log(handleFun("ABCDA"));



// remove dublicate value 
// function handleFun(arr){
// return [... new Set(arr)]
// }

// function handleFun(arr){
// let sorted = [...new Set(arr)].sort((a,b)=>b-a)
// return sorted[1]
// }


// console.log(handleFun([2,1,3,4,5]));

// fillter 

// let users = [{name:"B"},{name:"A"}]

// let result = users.filter((users)=> users.name === "A");
// console.log(result);

// import fs from "fs"

// fs.writeFileSync(`a.txt`,"hello",'utf-8')
// fs.readFile('a.txt',"utf-8",(err,data)=>{
// console.log(data);

// })
// fs.unlinkSync("a.txt")

// import http from "http";

// const server = http.createServer((req,res)=>{
// if (req.method === "GET" && req.url === "/") {
//  res.writeHead(200,{'content-type' : 'text/plain'})
//  res.end("hello ")       
// }
// })

// server.listen(3000,()=>{
//     console.log("ss");
    
// })

// app.post("/user",async (req,res)=>{
//     try{
//  const user = new User(req.body);
//  await user.save();
//  res.send(user)
//     }catch{

//     }
// })

function outer(){
  let count = 0
  return function(){
    count++
    console.log(count)
  }
}

console.log(outer());
