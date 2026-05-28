const { DataTypes } = require("sequelize");

const sequelize = require("../config/database");

const Signal = sequelize.define("Signal", {

    symbol: {
        type: DataTypes.STRING,
        allowNull: false
    },

    direction: {
        type: DataTypes.ENUM("BUY", "SELL"),
        allowNull: false
    },

    entryPrice: {
        type: DataTypes.FLOAT,
        allowNull: false
    },

    stopLoss: {
        type: DataTypes.FLOAT,
        allowNull: false
    },

    targetPrice: {
        type: DataTypes.FLOAT,
        allowNull: false
    },

    entryTime: {
        type: DataTypes.DATE,
        allowNull: false
    },

    expiryTime: {
        type: DataTypes.DATE,
        allowNull: false
    },

    status: {
        type: DataTypes.ENUM(
            "OPEN",
            "TARGET_HIT",
            "STOPLOSS_HIT",
            "EXPIRED"
        ),
        defaultValue: "OPEN"
    },

    realizedRoi: {
        type: DataTypes.FLOAT,
        allowNull: true
    }

});

module.exports = Signal;