function validateSignal(data) {

    const {
        direction,
        entryPrice,
        stopLoss,
        targetPrice,
        entryTime,
        expiryTime
    } = data;

    // Expiry validation

    if (new Date(expiryTime)
        <= new Date(entryTime)) {

        return "Expiry time must be after entry time";
    }

    // BUY validation

    if (direction === "BUY") {

        if (stopLoss >= entryPrice) {
            return "BUY: Stop loss must be less than entry";
        }

        if (targetPrice <= entryPrice) {
            return "BUY: Target must be greater than entry";
        }
    }

    // SELL validation

    else if (direction === "SELL") {

        if (stopLoss <= entryPrice) {
            return "SELL: Stop loss must be greater than entry";
        }

        if (targetPrice >= entryPrice) {
            return "SELL: Target must be less than entry";
        }
    }

    else {
        return "Direction must be BUY or SELL";
    }

    return null;
}

module.exports = validateSignal;