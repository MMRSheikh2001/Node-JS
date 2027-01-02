

const handle = (req, res) => {
    console.log(req.app.locals.title);

    res.send("<h1>Hello,World</h1>");
    // console.log(req.body);
    // console.log(typeof (req.body));

}

module.exports = handle;