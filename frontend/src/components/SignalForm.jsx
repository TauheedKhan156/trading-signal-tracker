import { useState } from "react";

import axios from "axios";

function SignalForm() {

    const [formData, setFormData] = useState({

        symbol: "",
        direction: "BUY",
        entryPrice: "",
        stopLoss: "",
        targetPrice: "",
        entryTime: "",
        expiryTime: ""
    });

    function handleChange(e) {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }


    async function handleSubmit(e) {

        e.preventDefault();

        try {

            await axios.post(
                "http://localhost:5000/api/signals",
                formData
            );

            alert("Signal created successfully");

            setFormData({

                symbol: "",
                direction: "BUY",
                entryPrice: "",
                stopLoss: "",
                targetPrice: "",
                entryTime: "",
                expiryTime: ""
            });

        } catch (err) {

            alert(
                err.response?.data?.error
                ||
                "Something went wrong"
            );
        }
    }


    return (

        <form onSubmit={handleSubmit}>

            <h2>Create Signal</h2>

            <input
                type="text"
                name="symbol"
                placeholder="BTCUSDT"
                value={formData.fieldName}
                onChange={handleChange}
            />

            <br /><br />

            <select
                name="direction"
                onChange={handleChange}
            >

                <option value="BUY">
                    BUY
                </option>

                <option value="SELL">
                    SELL
                </option>

            </select>

            <br /><br />

            <input
                type="number"
                name="entryPrice"
                placeholder="Entry Price"
                value={formData.fieldName}
                onChange={handleChange}
            />

            <br /><br />

            <input
                type="number"
                name="stopLoss"
                placeholder="Stop Loss"
                value={formData.fieldName}
                onChange={handleChange}
            />

            <br /><br />

            <input
                type="number"
                name="targetPrice"
                placeholder="Target Price"
                value={formData.fieldName}
                onChange={handleChange}
            />

            <br /><br />

            <input
                type="datetime-local"
                name="entryTime"
                value={formData.fieldName}
                onChange={handleChange}
            />

            <br /><br />

            <input
                type="datetime-local"
                name="expiryTime"
                value={formData.fieldName}
                onChange={handleChange}
            />

            <br /><br />

            <button type="submit">
                Create Signal
            </button>

        </form>
    );
}

export default SignalForm;