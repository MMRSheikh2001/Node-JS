const express = require('express');
const cookieParser = require('cookie-parser');
const handler = require('./handle');



const app = express();

app.use(cookieParser());

const admin = express();

app.use('/admin', admin);
app.use(express.json());


app.get('/', (req, res) => {
    console.log(req.baseUrl);
    console.log(req.originalUrl);
    console.log(req.hostname);
    console.log(req.method);
    console.log(req.protocol);
    console.log(req.params);
    console.log(req.query);
    console.log(req.secure);
    console.log(req.cookies);
    res.send("<h1>Hello, World</h1>");
});


app.get('/user/:id', (req, res) => {
    console.log("Param id : ", req.params);
    console.log("Filter : ", req.query);
    res.send("<h1>This is req.params practice</h1>");
});

app.post('/user', (req, res) => {
    console.log(req.body);

    res.send("This is post request req.body practice");
})

admin.all('/about', (req, res) => {
    console.log(req.baseUrl);
    console.log(req.originalUrl);

    res.send("<h1>This is about page</h1>");
})




app.listen(8080, () => {
    console.log("Listening to Port 8080");
})