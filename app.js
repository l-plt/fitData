import express, { json } from 'express';
import routes from './routes/index.js';
const app = express();
const PORT = 3000;

app.use(json());

app.set('view engine', 'pug')
app.use('/', routes);

app.listen(PORT, () => {
    console.log(`PORT is running on ${PORT}`);
});

export default app;