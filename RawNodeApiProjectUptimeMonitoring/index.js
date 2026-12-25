// Title : Uptime Monitoring Application


//dependency
const http = require("http");
const url = require('url');


const app = {}

app.config = {
    port: 3000
}


app.createServer = () => {
    const server = http.createServer(app.handleReqRes);
    server.listen(app.config.port, () => {
        console.log(`Listening to port ${app.config.port}`);
    });
}

app.handleReqRes = (req, res) => {

    //req andle

    const parseUrl = url.parse(req.url, true);
    //   console.log(parseUrl);

    const path = parseUrl.pathname;
    // console.log(path);

    const trimmedPath = path.replace(/^\/+|\/+$/g, '');

   console.log(trimmedPath);


   const method=req.method.toLowerCase();
   console.log(method);

   const queryStringObject=parseUrl.query;
   console.log(queryStringObject);

   const headerObject=req.headers;
   console.log(headerObject);
    //res handling
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Hello, World");
}

app.createServer();