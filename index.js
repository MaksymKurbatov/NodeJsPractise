const Aplication = require('./fraemwork/Aplication');
const userRoute = require('./src/user-router');
const jsonParser = require('./fraemwork/parseJson');
const parseUrl = require('./fraemwork/parseUrl');

const PORT = process.env.PORT || 3000;

const app = new Aplication();

app.use(jsonParser);
app.use(parseUrl('http://localhost:3000'));
app.addRouter(userRoute);
app.listen(PORT, () => {
    console.log(`Server listening on ${PORT}`);
})
