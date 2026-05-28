const axios = require("axios");

async function getLivePrice(symbol) {

    try {

        const response = await axios.get(
            `https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`
        );

        return parseFloat(response.data.price);

    } catch (err) {

        console.log(err.message);

        return null;
    }
}

module.exports = {
    getLivePrice
};