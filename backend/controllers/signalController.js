const Signal = require("../models/Signal");


const {
    getLivePrice
} = require("../services/binanceService");

const validateSignal =
require("../utils/validateSignal");

// CREATE SIGNAL

async function createSignal(req, res) {

    try {

        const error =
        validateSignal(req.body);

        if (error) {

            return res.status(400).json({
                error
            });
        }

        const signal =
        await Signal.create(req.body);

        res.status(201).json(signal);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });
    }
}


// GET ALL SIGNALS

async function getSignals(req, res) {

    try {

        const signals =
        await Signal.findAll();

        const updatedSignals =
        await Promise.all(

            signals.map(async (signal) => {

                const currentPrice =
                await getLivePrice(signal.symbol);

                let remainingTime =
                    new Date(signal.expiryTime)
                    - new Date();

                remainingTime =
                Math.max(remainingTime, 0);

                const hours =
                Math.floor(
                    remainingTime / (1000 * 60 * 60)
                );

                const minutes =
                Math.floor(
                    (remainingTime % (1000 * 60 * 60))
                    / (1000 * 60)
                );

                remainingTime =
                `${hours}h ${minutes}m`;

                return {

                    ...signal.toJSON(),

                    currentPrice,

                    remainingTime
                };
            })
        );

        res.json(updatedSignals);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });
    }
}


// GET SIGNAL BY ID

async function getSignalById(req, res) {

    try {

        const signal =
        await Signal.findByPk(req.params.id);

        if (!signal) {

            return res.status(404).json({
                error: "Signal not found"
            });
        }

        res.json(signal);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });
    }
}


// DELETE SIGNAL

async function deleteSignal(req, res) {

    try {

        const signal =
        await Signal.findByPk(req.params.id);

        if (!signal) {

            return res.status(404).json({
                error: "Signal not found"
            });
        }

        await signal.destroy();

        res.json({
            message: "Signal deleted"
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });
    }
}


module.exports = {
    createSignal,
    getSignals,
    getSignalById,
    deleteSignal
};