const express = require('express');
const handler = require('./handler');


const app = express();
// const admin = express();

app.locals.title = "Mahbub app";

app.enable('case sensitive routing');

app.set('view engine', 'ejs');

app.get('/ejs', (req, res) => {
    res.render('index');
})

app.all('/all', (req, res) => {
    res.send("<h3>This is testing app all method which can be used for all http requests</h3>");
});

// app.use('/admin', admin);

// admin.on('mount', (parent) => {
//     console.log('Admin Mounted');
//     console.log(parent); // refers to the parent app
// });

// admin.get('/', (req, res) => {
//     console.log(admin.mountpath);
//     res.send("<h2>Welcome to admin Home page</h2>");
// })

// const router = express.Router(
//     {
//         caseSensitive: true
//     }
// );

// app.use(router);

// app.use(express.json()); JSON data

// app.use(express.urlencoded());   Form data

// app.use(express.static(__dirname + '/public/', {
//     index: 'home.html'
// }));

app.get('/', handle);

app.route('/route')
    .get((req, res) => {
        res.send("<h2>This is app.route() practice.Get Route</h2>");
    })
    .post((req, res) => {
        res.send("<h2>This is app.route() practice.Post Route</h2>");
    })

app.param('id', (req, res, next, id) => {

    const user = {
        userId: id,
        name: "Mahbub"
    };
    req.userDetails = user;


    next();
});

app.get('/id/:id', (req, res) => {
    console.log(req.userDetails);
    res.send(`<h1>Param used for ID:  ${req.userDetails.userId} Name:  ${req.userDetails.name}</h1>`);
})







const PORT = 8090;
app.listen(PORT, () => {
    console.log(`Listening on Port ${PORT}`);
});

