const fs=require("fs");
const http= require("http");




//const ourWriteStream=fs.createWriteStream(`${__dirname}/output.txt`,'utf-8');

// ourReadStream.on('data',(chunk)=>{
//     console.log(chunk.toString());
//     // ourWriteStream.write(chunk);


// })

const server=http.createServer((req,res)=>{
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        const ourReadStream=fs.createReadStream(`${__dirname}/data.txt`,'utf-8');
    ourReadStream.pipe(res);



});

server.listen(3500);

//ourReadStream.pipe(ourWriteStream);