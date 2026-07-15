import express from 'express'
import dotenv from 'dotenv'
import { connectionMongo } from './src/config/dataBase.js';
const app = express();
dotenv.config();
console.log(process.env.URI_MONGO);
let port = process.env.PORT;
await connectionMongo();
app.get('/', (req, res) => {
    res.send('Hola, bienvenido al backend de OldTime.')
})

app.listen(port, () => {
    console.log(`el servidor se esta ejecutando en http://localhost:${port}`)
})