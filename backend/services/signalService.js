const Signal = require("../models/Signal");

const {
    getLivePrice
} = require("./binanceService");


// ROI CALCULATION

function calculateROI(signal, currentPrice) {

    let roi;

    if (signal.direction === "BUY") {

        roi =
        (
            (currentPrice - signal.entryPrice)
            / signal.entryPrice
        ) * 100;

    } else {

        roi =
        (
            (signal.entryPrice - currentPrice)
            / signal.entryPrice
        ) * 100;
    }

    return Number(roi.toFixed(2));
}



// STATUS UPDATE LOGIC

async function updateSignalStatuses() {

    const signals = await Signal.findAll();

    for (const signal of signals) {

        // FINAL STATES SHOULD NEVER CHANGE

        if (
            signal.status === "TARGET_HIT"
            ||
            signal.status === "STOPLOSS_HIT"
            ||
            signal.status === "EXPIRED"
        ) {
            continue;
        }


        // FETCH LIVE PRICE

        const currentPrice =
        await getLivePrice(signal.symbol);

        if (!currentPrice) {
            continue;
        }


        // ROI

        signal.realizedRoi =
        calculateROI(signal, currentPrice);


        // BUY LOGIC

        if (signal.direction === "BUY") {

            if (currentPrice >= signal.targetPrice) {

                signal.status = "TARGET_HIT";
            }

            else if (
                currentPrice <= signal.stopLoss
            ) {

                signal.status = "STOPLOSS_HIT";
            }
        }


        // SELL LOGIC

        else if (signal.direction === "SELL") {

            if (currentPrice <= signal.targetPrice) {

                signal.status = "TARGET_HIT";
            }

            else if (
                currentPrice >= signal.stopLoss
            ) {

                signal.status = "STOPLOSS_HIT";
            }
        }


        // EXPIRY LOGIC

        if (
            new Date() > new Date(signal.expiryTime)
            &&
            signal.status === "OPEN"
        ) {

            signal.status = "EXPIRED";
        }


        await signal.save();
    }
}


module.exports = {
    updateSignalStatuses
};