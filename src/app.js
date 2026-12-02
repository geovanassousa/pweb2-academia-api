const express = require('express');

const app = express();

app.use(express.json());

// Middleware de logging
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Importação das rotas
const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');
const workoutRoutes = require('./routes/workoutRoutes');
const checkInRoutes = require('./routes/checkInRoutes');

const errorMiddleware = require('./middlewares/errorMiddleware');
const notFoundMiddleware = require('./middlewares/notFoundMiddleware');

// Registro das rotas
app.use('/users', userRoutes);
app.use('/auth', authRoutes);
app.use('/workouts', workoutRoutes);
app.use('/checkins', checkInRoutes);

// Rota inicial
app.get('/', (req, res) => {
    res.json({
        message: 'API da Academia está funcionando!'
    });
});

// Middleware de rota não encontrada
app.use(notFoundMiddleware);

// Middleware centralizado de erros
app.use(errorMiddleware);

module.exports = app;