
const {  StringDecoder } = require('string_decoder');
const url = require('url');

const routes=require("../routes");
const {notFoundHandler}=require('../handlers/routeHandlers/notFoundHandler');




const handler = {};

handler.handleReqRes = (req, res) => {

    //req andle

    const parseUrl = url.parse(req.url, true);
    //   console.log(parseUrl);

    const path = parseUrl.pathname;
    // console.log(path);

    const trimmedPath = path.replace(/^\/+|\/+$/g, '');

    console.log(trimmedPath);


    const method = req.method.toLowerCase();
    console.log(method);

    const queryStringObject = parseUrl.query;
    console.log(queryStringObject);

    const headerObject = req.headers;
    console.log(headerObject);

    const requestProperties={
        parseUrl,
        path,
        trimmedPath,
        method,
        queryStringObject,
        headerObject
    }

    const decoder = new StringDecoder('utf-8');
    let realData = '';

    const chosenHandler=routes[trimmedPath]?routes[trimmedPath]:notFoundHandler;

    chosenHandler(requestProperties,(statusCode,payload)=>{
        statusCode=typeof(statusCode)==='number'?statusCode: 500;
        payload=typeof(payload)=='object'?payload: {};

        const payloadString=JSON.stringify(payload);

        res.writeHead(statusCode);

        res.end(payloadString);

    });

    req.on('data', (buffer) => {

        realData += decoder.write(buffer);

    });
    req.on('end', () => {
        realData += decoder.end();
        console.log(realData);
    })



    //res handling
   
}

module.exports = handler;