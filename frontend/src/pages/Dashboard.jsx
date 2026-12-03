import { useEffect, useState } from "react";

import {
    Activity,
    ShieldAlert,
    ShieldCheck,
    Database,
    RefreshCw,
    Clock
} from "lucide-react";

import StatCard from "../components/StatCard";
import FraudChart from "../components/FraudChart";
import { getDashboardStats } from "../services/api";

function Dashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [lastUpdated, setLastUpdated] = useState(null);
    const [refreshing, setRefreshing] = useState(false);

    const fetchStats = async () => {
        try {
            setRefreshing(true);

            const data = await getDashboardStats();

            setStats(data);
            setError("");
            setLastUpdated(new Date());
        } catch (err) {
            console.error("Dashboard API Error:", err);
            setError("Unable to load dashboard statistics.");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchStats();

        const interval = setInterval(fetchStats, 5000);

        return () => clearInterval(interval);
    }, []);

    const formatNumber = (value) => {
        return Number(value || 0).toLocaleString("en-IN");
    };

    const totalTransactions = Number(stats?.total_transactions || 0);
    const fraudTransactions = Number(stats?.fraud_transactions || 0);

    const fraudRate =
        totalTransactions > 0
            ? (fraudTransactions / totalTransactions) * 100
            : 0;

    const modelMetrics = [
        {
            name: "Precision",
            value: 76.79,
            description: "Correct fraud predictions"
        },
        {
            name: "Recall",
            value: 87.76,
            description: "Fraud cases detected"
        },
        {
            name: "F1 Score",
            value: 81.90,
            description: "Precision and recall balance"
        },
        {
            name: "PR-AUC",
            value: 87.56,
            description: "Precision-recall performance"
        }
    ];

    return (
        <div className="dashboard">

            {/* Page Header */}
            <div className="page-heading">
                <div>
                    <h1>Dashboard Overview</h1>
                    <p>
                        FraudShield AI transaction monitoring system.
                    </p>
                </div>

                <div className="system-status">
                    <span className="status-dot"></span>
                    System Active
                </div>
            </div>

            {/* Refresh Information */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "20px",
                    flexWrap: "wrap",
                    gap: "10px"
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        color: "#64748b",
                        fontSize: "13px"
                    }}
                >
                    <Clock size={16} />

                    {lastUpdated
                        ? `Last updated: ${lastUpdated.toLocaleTimeString()}`
                        : "Waiting for data..."}
                </div>

                <button
                    onClick={fetchStats}
                    disabled={refreshing}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "8px 14px",
                        borderRadius: "8px",
                        border: "1px solid #334155",
                        background: "#1e293b",
                        color: "white",
                        cursor: refreshing ? "not-allowed" : "pointer"
                    }}
                >
                    <RefreshCw
                        size={16}
                        style={{
                            animation: refreshing
                                ? "spin 1s linear infinite"
                                : "none"
                        }}
                    />

                    Refresh
                </button>
            </div>

            {error && (
                <p style={{ color: "#ef4444" }}>
                    {error}
                </p>
            )}

            {/* Statistics Cards */}
            <div className="stats-grid">

                <StatCard
                    title="Total Transactions"
                    value={
                        loading
                            ? "..."
                            : formatNumber(stats?.total_transactions)
                    }
                    icon={Database}
                    color="#2563eb"
                    description="Analyzed transactions"
                />

                <StatCard
                    title="Genuine Transactions"
                    value={
                        loading
                            ? "..."
                            : formatNumber(stats?.genuine_transactions)
                    }
                    icon={ShieldCheck}
                    color="#16a34a"
                    description="Verified genuine"
                />

                <StatCard
                    title="Fraud Transactions"
                    value={
                        loading
                            ? "..."
                            : formatNumber(stats?.fraud_transactions)
                    }
                    icon={ShieldAlert}
                    color="#dc2626"
                    description="Detected fraud"
                />

                <StatCard
                    title="Fraud Rate"
                    value={
                        loading
                            ? "..."
                            : `${fraudRate.toFixed(2)}%`
                    }
                    icon={Activity}
                    color="#ea580c"
                    description="Fraud among analyzed transactions"
                />

                <StatCard
                    title="Model ROC-AUC"
                    value="98.44%"
                    icon={Activity}
                    color="#9333ea"
                    description="XGBoost evaluation"
                />

            </div>

            {/* Charts and Performance */}
            <div className="dashboard-content">

                <FraudChart />

                <div className="performance-card">
                    <h3>Model Performance</h3>

                    {modelMetrics.map((metric) => (
                        <div
                            className="performance-item"
                            key={metric.name}
                            style={{
                                display: "block",
                                marginBottom: "18px"
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    marginBottom: "6px"
                                }}
                            >
                                <span>{metric.name}</span>

                                <strong>
                                    {metric.value.toFixed(2)}%
                                </strong>
                            </div>

                            <div
                                style={{
                                    width: "100%",
                                    height: "8px",
                                    background: "#e2e8f0",
                                    borderRadius: "10px",
                                    overflow: "hidden"
                                }}
                            >
                                <div
                                    style={{
                                        width: `${metric.value}%`,
                                        height: "100%",
                                        background: "#6366f1",
                                        borderRadius: "10px"
                                    }}
                                />
                            </div>

                            <small
                                style={{
                                    display: "block",
                                    marginTop: "5px",
                                    color: "#64748b"
                                }}
                            >
                                {metric.description}
                            </small>
                        </div>
                    ))}

                    <hr />

                    <div className="performance-item">
                        <span>Evaluation Threshold</span>
                        <strong>0.50</strong>
                    </div>

                    <div className="performance-item">
                        <span>Live Prediction Threshold</span>
                        <strong>0.80</strong>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;