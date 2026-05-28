const router = require("express").Router();

const {
    createSignal,
    getSignals,
    getSignalById,
    deleteSignal
} = require("../controllers/signalController");


// CREATE

router.post("/", createSignal);


// GET ALL

router.get("/", getSignals);


// GET BY ID

router.get("/:id", getSignalById);


// DELETE

router.delete("/:id", deleteSignal);


module.exports = router;