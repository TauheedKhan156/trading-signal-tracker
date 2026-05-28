import SignalForm from "./components/SignalForm";

import Dashboard from "./components/Dashboard";


function App() {

    return (

        <div>

            <h1>
                Trading Signal Tracker
            </h1>

            <SignalForm />

            <hr />

            <Dashboard />

        </div>
    );
}

export default App;