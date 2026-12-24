const http =require("http");


const server=http.createServer((req,res)=>{
    if(req.url=="/"){
    res.write("Hello,World");
    res.write("How are You?");
    
    res.end();
    }

    else{
        res.write("You enterered wrong url");
        res.end();
    }
});
let count=0;

server.on('connection',()=>{
    console.log("New Connection count  ");
    count++;

    console.log(count);
})

server.listen(3000);

console.log("Listening on Port 3000");