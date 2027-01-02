const express = require('express');

const app = express();

const admin = express();

app.use('/admin', admin);


app.get('/', (req, res) => {
    console.log(req.baseUrl);
    console.log(req.originalUrl);
    console.log(req.hostname);
    console.log(req.method);
    console.log(req.protocol);
    console.log(req.params);
    console.log(req.query);
    console.log(req.secure);
    res.send("<h1>Hello, World</h1>");
});

admin.all('/about', (req, res) => {
    console.log(req.baseUrl);
    console.log(req.originalUrl);

    res.send("<h1>This is about page</h1>");
})




app.listen(8080, () => {
    console.log("Listening to Port 8080");
})