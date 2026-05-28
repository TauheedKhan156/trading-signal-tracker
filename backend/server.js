const express = require("express");
const cors = require("cors");

const {
    updateSignalStatuses
} = require("./services/signalService");

const sequelize = require("./config/database");

require("./models/Signal");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend running");
});

app.use(
    "/api/signals",
    require("./routes/signalRoutes")
);

sequelize.sync();

setInterval(async () => {

    console.log("Refreshing signals...");

    await updateSignalStatuses();

}, 15000);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});