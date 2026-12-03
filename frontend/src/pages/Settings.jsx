import { useEffect, useState } from "react";

import {
    Settings as SettingsIcon,
    Server,
    Database,
    Brain,
    ShieldCheck,
    RefreshCw,
    Activity
} from "lucide-react";

import { checkHealth } from "../services/api";

function Settings() {

    const [health, setHealth] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchHealth = async () => {
        try {
            setLoading(true);

            const data = await checkHealth();

            setHealth(data);
            setError("");

        } catch (err) {
            setHealth(null);
            setError("Backend server is not responding.");
        } finally {
            setLoading(false);
        }
    };

   useEffect(() => {
    fetchHealth();

    const interval = setInterval(() => {
        fetchHealth();
    }, 10000);

    return () => clearInterval(interval);
}, []);
    const sectionStyle = {
        background: "var(--card-bg, #ffffff)",
        padding: "22px",
        borderRadius: "12px",
        marginBottom: "20px",
        border: "1px solid rgba(128,128,128,0.2)"
    };

    const itemStyle = {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 0",
        borderBottom: "1px solid rgba(128,128,128,0.15)",
        gap: "15px"
    };

    const labelStyle = {
        display: "flex",
        alignItems: "center",
        gap: "10px"
    };

    const valueStyle = {
        fontWeight: "600",
        textAlign: "right"
    };

    return (
        <div className="settings-page">

            {/* Header */}
            <div className="page-heading">
                <div>
                    <h1>System Settings</h1>
                    <p>
                        Manage and monitor FraudShield AI configuration.
                    </p>
                </div>

                <SettingsIcon size={30} />
            </div>

            {/* System Information */}
            <div style={sectionStyle}>

                <h2>System Information</h2>

                <div style={itemStyle}>
                    <span>Application Name</span>
                    <strong>FraudShield AI</strong>
                </div>

                <div style={itemStyle}>
                    <span>Application Version</span>
                    <strong>1.0.0</strong>
                </div>

                <div style={itemStyle}>
                    <span>Architecture</span>
                    <strong>React + FastAPI</strong>
                </div>

                <div style={itemStyle}>
                    <span>Database Technology</span>
                    <strong>PostgreSQL</strong>
                </div>

            </div>

            {/* Machine Learning Model */}
            <div style={sectionStyle}>

                <h2>
                    <Brain size={20} style={{ verticalAlign: "middle" }} />
                    {" "}Machine Learning Configuration
                </h2>

                <div style={itemStyle}>
                    <span>Model Name</span>
                    <strong>XGBoost Classifier</strong>
                </div>

                <div style={itemStyle}>
                    <span>ROC-AUC Score</span>
                    <strong>98.44%</strong>
                </div>

                <div style={itemStyle}>
                    <span>Precision</span>
                    <strong>76.79%</strong>
                </div>

                <div style={itemStyle}>
                    <span>Recall</span>
                    <strong>87.76%</strong>
                </div>

                <div style={itemStyle}>
                    <span>F1 Score</span>
                    <strong>81.90%</strong>
                </div>

                <div style={itemStyle}>
                    <span>Detection Threshold</span>
                    <strong>0.80</strong>
                </div>

            </div>

            {/* Backend Health */}
            <div style={sectionStyle}>

                <h2>
                    <Server size={20} style={{ verticalAlign: "middle" }} />
                    {" "}Backend Health
                </h2>

                <div style={itemStyle}>
                    <span style={labelStyle}>
                        <Activity size={18} />
                        API Server
                    </span>

                    <strong style={{
                        color: loading
                            ? "#d97706"
                            : health
                            ? "#16a34a"
                            : "#dc2626"
                    }}>
                        {loading
                            ? "Checking..."
                            : health
                            ? "Connected"
                            : "Disconnected"}
                    </strong>
                </div>

                <div style={itemStyle}>
                    <span style={labelStyle}>
                        <Brain size={18} />
                        ML Model
                    </span>

                    <strong style={{
                        color: health?.model_loaded
                            ? "#16a34a"
                            : "#dc2626"
                    }}>
                        {health
                            ? health.model_loaded
                                ? "Loaded"
                                : "Not Loaded"
                            : "Unknown"}
                    </strong>
                </div>

               <div style={itemStyle}>
    <span style={labelStyle}>
        <Database size={18} />
        PostgreSQL Database
    </span>

    <strong style={{
        color: loading
            ? "#d97706"
            : health?.database_connected
            ? "#16a34a"
            : "#dc2626"
    }}>
        {loading
            ? "Checking..."
            : health
            ? health.database_connected
                ? "Connected"
                : "Disconnected"
            : "Unknown"}
    </strong>
</div>

                {error && (
                    <p style={{ color: "#dc2626" }}>
                        {error}
                    </p>
                )}

                <button
                    onClick={fetchHealth}
                    disabled={loading}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        marginTop: "18px",
                        padding: "10px 16px",
                        border: "none",
                        borderRadius: "8px",
                        background: "#2563eb",
                        color: "white",
                        cursor: "pointer"
                    }}
                >
                    <RefreshCw size={16} />
                    Check System Health
                </button>

            </div>

            {/* Security Configuration */}
            <div style={sectionStyle}>

                <h2>
                    <ShieldCheck size={20} style={{ verticalAlign: "middle" }} />
                    {" "}Security Configuration
                </h2>

                <div style={itemStyle}>
                    <span>Fraud Detection</span>
                    <strong style={{ color: "#16a34a" }}>
                        Enabled
                    </strong>
                </div>

                <div style={itemStyle}>
                    <span>Transaction Logging</span>
                    <strong style={{ color: "#16a34a" }}>
                        Enabled
                    </strong>
                </div>

                <div style={itemStyle}>
                    <span>SHAP Explainability</span>
                    <strong style={{ color: "#16a34a" }}>
                        Enabled
                    </strong>
                </div>

            </div>

        </div>
    );
}

export default Settings;