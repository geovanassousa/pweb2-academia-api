function errorMiddleware(err, req, res, next) {
    console.error(err);

    const statusCode = err.statusCode || 500;

    return res.status(statusCode).json({
        message: statusCode === 500
            ? 'Erro interno do servidor.'
            : err.message
    });
}

module.exports = errorMiddleware;