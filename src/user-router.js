const Router = require('../fraemwork/Router');
const router = new Router();


const users = [
    {id: 1, name: "John"},
    {id: 2, name: "Doe"},
]
router.get('/users', (req, res) => {
    console.log(req.params);
    if(req.params.id) {
        return res.send(users.find(user => user.id == req.params.id));
    }
    res.send(users);
})
router.post('/users', (req, res) => {
    console.log(req.body);
    const user = req.body;
    users.push(user);
    res.send(users);
})

module.exports = router;