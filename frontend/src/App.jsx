import { useState } from "react";

import Sidebar from "./components/Sidebar.jsx";
import Navbar from "./components/navbar.jsx";

import Dashboard from "./pages/Dashboard";
import FraudDetection from "./pages/FraudDetection";
import TransactionHistory from "./pages/TransactionHistory";
import Settings from "./pages/Settings";

import "./App.css";

function App() {

    const [activePage, setActivePage] = useState("Dashboard");

    const renderPage = () => {

        switch (activePage) {

            case "Dashboard":
                return <Dashboard />;

            case "Fraud Detection":
                return <FraudDetection />;

            case "Transaction History":
                return <TransactionHistory />;

            case "Settings":
                return <Settings />;

            default:
                return <Dashboard />;
        }
    };

    return (
        <div className="app-container">

            <Sidebar
                activePage={activePage}
                setActivePage={setActivePage}
            />

            <main className="main-content">

                <Navbar />

                <div className="page-content">
                    {renderPage()}
                </div>

            </main>

        </div>
    );
}

export default App;