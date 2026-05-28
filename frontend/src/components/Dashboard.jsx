import { useEffect, useState } from "react";

import axios from "axios";

function Dashboard() {

    const [signals, setSignals] = useState([]);


    async function fetchSignals() {

        try {

            const response =
            await axios.get(
                "http://localhost:5000/api/signals"
            );

            setSignals(response.data);

        } catch (err) {

            console.log(err);
        }
    }

    async function deleteSignal(id) {

        try {

            await axios.delete(
                `http://localhost:5000/api/signals/${id}`
            );

            fetchSignals();

        } catch (err) {

            console.log(err);
        }
    }


    useEffect(() => {

        fetchSignals();

        const interval =
        setInterval(fetchSignals, 5000);

        return () => clearInterval(interval);

    }, []);


    return (

        <div>

            <h2>Signals Dashboard</h2>

            <table border="1" cellPadding="10">

                <thead>

                    <tr>

                        <th>Symbol</th>
                        <th>Direction</th>
                        <th>Entry</th>
                        <th>Target</th>
                        <th>Stop Loss</th>
                        <th>Current Price</th>
                        <th>Status</th>
                        <th>ROI %</th>
                        <th>Remaining Time</th>
                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        signals.map(signal => (

                            <tr key={signal.id}>

                                <td>{signal.symbol}</td>

                                <td>{signal.direction}</td>

                                <td>{signal.entryPrice}</td>

                                <td>{signal.targetPrice}</td>

                                <td>{signal.stopLoss}</td>

                                <td>{signal.currentPrice}</td>

                                <td
                                    style={{

                                        color:

                                        signal.status === "TARGET_HIT"
                                        ? "green"

                                        :

                                        signal.status === "STOPLOSS_HIT"
                                        ? "red"

                                        :

                                        signal.status === "EXPIRED"
                                        ? "gray"

                                        :

                                        "orange",

                                        fontWeight: "bold"
                                    }}
                                >
                                    {signal.status}
                                </td>

                                <td
                                    style={{
                                        color:
                                        signal.realizedRoi >= 0
                                        ? "green"
                                        : "red",

                                        fontWeight: "bold"
                                    }}
                                >
                                    {signal.realizedRoi}%
                                </td>

                                <td>{signal.remainingTime}</td>

                                <td>

                                    <button
                                        onClick={() => deleteSignal(signal.id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>
                        ))
                    }

                </tbody>

            </table>

        </div>
    );
}

export default Dashboard;