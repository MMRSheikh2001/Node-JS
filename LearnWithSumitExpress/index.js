const express = require('express');


const app = express();

const router = express.Router(
    {
        caseSensitive: true
    }
);

app.use(router);

// app.use(express.json()); JSON data

// app.use(express.urlencoded());   Form data

app.use(express.static(__dirname + '/public/', {
    index: 'home.html'
}));

router.get('/', (req, res) => {
    res.send("<h1>Hello,World</h1>");
    // console.log(req.body);
    // console.log(typeof (req.body));

})




const PORT = 8090;
app.listen(PORT, () => {
    console.log(`Listening on Port ${PORT}`);
});

