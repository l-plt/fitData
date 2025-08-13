const express = require('express');
const app = express();
const PORT = 3000;
const routes = require('./routes/index.js');

app.use(express.json());
app.use('/', routes);

app.listen(PORT, () => {
    console.log(`PORT is running on ${PORT}`);
});

module.exports = app;