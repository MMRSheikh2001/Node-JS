
const handler = (req, res) => {
    console.log(req.app.get('view engine'));
    console.log(req.accepts('json'));
    res.send('Hello , World');
};

module.exports = handler;