import { useEffect, useState } from "react";

import {
    Search,
    ShieldCheck,
    ShieldAlert,
    RefreshCw,
    Eye,
    X,
    Brain,
    Loader2,
    Download
} from "lucide-react";

import {
    getTransactions,
    getExplanation
} from "../services/api";

function TransactionHistory() {

    const [transactions, setTransactions] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const [selectedTransaction, setSelectedTransaction] = useState(null);
    const [explanation, setExplanation] = useState(null);

    const [loading, setLoading] = useState(true);
    const [detailsLoading, setDetailsLoading] = useState(false);

    const [error, setError] = useState("");
    const [detailsError, setDetailsError] = useState("");

    // Fetch transactions from backend
    const fetchTransactions = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getTransactions();
            setTransactions(data);

        } catch (err) {
            setError("Unable to load transaction history.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    // Search and filter transactions
    const filteredTransactions = transactions.filter((transaction) => {

        const matchesSearch =
            String(transaction.id).includes(search.trim()) ||
            transaction.prediction.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" ||
            transaction.prediction === filter;

        return matchesSearch && matchesFilter;
    });

    // Export filtered transactions to CSV
    const exportToCSV = () => {

        if (filteredTransactions.length === 0) {
            alert("No transactions available to export.");
            return;
        }

        const headers = [
            "Transaction ID",
            "Prediction",
            "Fraud Probability",
            "Threshold",
            "Created At"
        ];

        const rows = filteredTransactions.map((transaction) => [
            transaction.id,
            transaction.prediction,
            (transaction.fraud_probability * 100).toFixed(2) + "%",
            transaction.threshold,
            new Date(transaction.created_at).toLocaleString()
        ]);

        const csvContent = [
            headers.join(","),
            ...rows.map(row =>
                row.map(value =>
                    `"${String(value ?? "").replace(/"/g, '""')}"`
                ).join(",")
            )
        ].join("\n");

        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "FraudShield_Transaction_History.csv";

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };

    // Open transaction details and SHAP explanation
    const openDetails = async (transaction) => {

        setSelectedTransaction(transaction);
        setExplanation(null);
        setDetailsError("");

        try {
            setDetailsLoading(true);

            const data = await getExplanation(transaction.id);
            setExplanation(data);

        } catch (err) {
            setDetailsError(
                err.response?.data?.detail ||
                "Unable to load transaction explanation."
            );
        } finally {
            setDetailsLoading(false);
        }
    };

    // Close transaction details
    const closeDetails = () => {
        setSelectedTransaction(null);
        setExplanation(null);
        setDetailsError("");
    };

    return (
        <div className="transaction-history">

            {/* Page Heading */}
            <div className="page-heading">

                <div>
                    <h1>Transaction History</h1>
                    <p>
                        View and analyze transactions saved in PostgreSQL.
                    </p>
                </div>

                <button onClick={fetchTransactions} disabled={loading}>
                    <RefreshCw size={16} />
                    {loading ? "Loading..." : "Refresh"}
                </button>

            </div>

            <div className="history-card">

                {/* Search Toolbar */}
                <div className="history-toolbar">

                    <h2>Saved Transactions</h2>

                    <div className="search-box">
                        <Search size={18} />

                        <input
                            type="text"
                            placeholder="Search ID or prediction..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    {/* CSV Export Button */}
                    <button onClick={exportToCSV}>
                        <Download size={16} />
                        Export CSV
                    </button>

                </div>

                {/* Filters */}
                <div style={{
                    display: "flex",
                    gap: "10px",
                    marginBottom: "20px",
                    flexWrap: "wrap"
                }}>

                    {["All", "Fraud", "Genuine"].map((option) => (

                        <button
                            key={option}
                            onClick={() => setFilter(option)}
                            style={{
                                opacity: filter === option ? 1 : 0.65
                            }}
                        >
                            {option}
                        </button>

                    ))}

                    <button
                        onClick={() => {
                            setSearch("");
                            setFilter("All");
                        }}
                    >
                        Clear Filters
                    </button>

                </div>

                {/* Transaction Table */}
                {loading ? (
                    <p>Loading transactions...</p>
                ) : error ? (
                    <p className="error-message">{error}</p>
                ) : (

                    <div className="table-container">

                        <table>

                            <thead>
                                <tr>
                                    <th>Transaction ID</th>
                                    <th>Prediction</th>
                                    <th>Fraud Probability</th>
                                    <th>Threshold</th>
                                    <th>Date</th>
                                    <th>Details</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredTransactions.map((transaction) => (

                                    <tr key={transaction.id}>

                                        <td>TXN-{transaction.id}</td>

                                        <td>
                                            <span className={`status-badge ${
                                                transaction.prediction === "Fraud"
                                                    ? "fraud-badge"
                                                    : "genuine-badge"
                                            }`}>

                                                {transaction.prediction === "Fraud"
                                                    ? <ShieldAlert size={15} />
                                                    : <ShieldCheck size={15} />
                                                }

                                                {transaction.prediction}

                                            </span>
                                        </td>

                                        <td>
                                            {(transaction.fraud_probability * 100).toFixed(2)}%
                                        </td>

                                        <td>{transaction.threshold}</td>

                                        <td>
                                            {new Date(
                                                transaction.created_at
                                            ).toLocaleString()}
                                        </td>

                                        <td>
                                            <button
                                                onClick={() => openDetails(transaction)}
                                            >
                                                <Eye size={16} />
                                                View
                                            </button>
                                        </td>

                                    </tr>

                                ))}

                                {filteredTransactions.length === 0 && (
                                    <tr>
                                        <td colSpan="6">
                                            No transactions found.
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>
                )}

            </div>

            {/* Transaction Details */}
            {selectedTransaction && (

                <div className="history-card" style={{ marginTop: "25px" }}>

                    <div className="history-toolbar">

                        <h2>
                            Transaction TXN-{selectedTransaction.id}
                        </h2>

                        <button onClick={closeDetails}>
                            <X size={16} />
                            Close
                        </button>

                    </div>

                    <p>
                        <strong>Prediction:</strong>{" "}
                        {selectedTransaction.prediction}
                    </p>

                    <p>
                        <strong>Fraud Probability:</strong>{" "}
                        {(selectedTransaction.fraud_probability * 100).toFixed(2)}%
                    </p>

                    <p>
                        <strong>Detection Threshold:</strong>{" "}
                        {selectedTransaction.threshold}
                    </p>

                    <p>
                        <strong>Created At:</strong>{" "}
                        {new Date(
                            selectedTransaction.created_at
                        ).toLocaleString()}
                    </p>

                    <h3 style={{ marginTop: "25px" }}>
                        <Brain size={20} style={{ verticalAlign: "middle" }} />
                        {" "}SHAP Explanation
                    </h3>

                    {detailsLoading && (
                        <p>
                            <Loader2 size={18} />
                            Loading explanation...
                        </p>
                    )}

                    {detailsError && (
                        <p className="error-message">
                            {detailsError}
                        </p>
                    )}

                    {explanation && explanation.top_features.map((item, index) => (

                        <div
                            key={index}
                            style={{
                                padding: "12px",
                                marginBottom: "10px",
                                borderRadius: "8px",
                                background: "rgba(128,128,128,0.08)"
                            }}
                        >

                            <strong>{item.feature}</strong>

                            <p>Feature Value: {item.value}</p>

                            <p>
                                SHAP Value: {item.shap_value.toFixed(4)}
                            </p>

                            <p>
                                Influence:{" "}
                                {item.shap_value > 0
                                    ? "Towards Fraud"
                                    : item.shap_value < 0
                                    ? "Towards Genuine"
                                    : "Neutral"}
                            </p>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default TransactionHistory;