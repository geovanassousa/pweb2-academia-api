const checkInService = require('../services/checkInService');

async function createCheckIn(req, res) {
    try {
        const checkIn = await checkInService.createCheckIn(req.user.userId);

        return res.status(201).json({
            message: 'Check-in registrado com sucesso!',
            checkIn
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Erro interno ao registrar check-in.'
        });
    }
}

async function listMyCheckIns(req, res) {
    try {
        const checkIns = await checkInService.listMyCheckIns(req.user.userId);

        return res.status(200).json(checkIns);
    } catch (error) {
        return res.status(500).json({
            message: 'Erro interno ao consultar check-ins.'
        });
    }
}

async function listAllCheckIns(req, res) {
    try {
        const checkIns = await checkInService.listAllCheckIns();

        return res.status(200).json(checkIns);
    } catch (error) {
        return res.status(500).json({
            message: 'Erro interno ao consultar check-ins.'
        });
    }
}

module.exports = {
    createCheckIn,
    listMyCheckIns,
    listAllCheckIns
};