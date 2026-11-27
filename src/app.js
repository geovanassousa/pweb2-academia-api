const express = require('express');

const app = express();

// Middleware para interpretar JSON enviado nas requisições
app.use(express.json());

// Middleware de logging básico
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Rota inicial
app.get('/', (req, res) => {
    res.json({
        message: 'API da Academia está funcionando!'
    });
});

module.exports = app;