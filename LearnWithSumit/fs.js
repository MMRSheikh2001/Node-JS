const fs=require("fs");


fs.writeFileSync("hello.txt","Hello,World");
fs.appendFileSync("hello.txt","\nHow are you");

 fs.readFileSync("hello.txt",(err,data)=>{

 console.log(data.toString());
 });

console.log("Hello");