const express = require('express');
const inventarioRoutes = require('./routes/inventario.routes');

const app = express();

app.use(express.json());
app.use('/inventario', inventarioRoutes);

module.exports = app;