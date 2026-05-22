import express from 'express';

const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.json({ message: 'hello from express with linux server!' , author: "muhamamad sadoon"});
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}!`);
});