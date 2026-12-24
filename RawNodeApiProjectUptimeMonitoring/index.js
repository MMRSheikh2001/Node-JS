// Title : Uptime Monitoring Application


//dependency
const http=require("http");

const app={}

app.config={
    port: 3000
}


app.createServer=()=>{
   const server= http.createServer(app.handleReqRes);
   server.listen(app.config.port,()=>{
    console.log(`Listening to port ${app.config.port}`);
   });
}

app.handleReqRes=(req,res)=>{
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Hello, World");
}

app.createServer();