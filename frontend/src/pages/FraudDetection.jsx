import ShapChart from "../components/ShapChart";
import { useState } from "react";
import { predictFraud, getExplanation } from "../services/api";

import {
    ShieldAlert,
    ShieldCheck,
    Loader2,
    Brain
} from "lucide-react";

import ShapChart from "../components/ShapChart";

function FraudDetection() {

    const [features, setFeatures] = useState("");
    const [result, setResult] = useState(null);
    const [explanation, setExplanation] = useState(null);

    const [loading, setLoading] = useState(false);
    const [explanationLoading, setExplanationLoading] = useState(false);

    const [error, setError] = useState("");
    const [explanationError, setExplanationError] = useState("");

    const handlePrediction = async (e) => {
        e.preventDefault();

        setResult(null);
        setExplanation(null);
        setError("");
        setExplanationError("");

        const values = features
            .split(",")
            .map(value => value.trim())
            .map(Number);

        if (
            values.length !== 30 ||
            values.some(value => !Number.isFinite(value))
        ) {
            setError("Enter exactly 30 valid numeric features.");
            return;
        }

        try {
            setLoading(true);

            const response = await predictFraud(values);

            setResult(response);

            try {
                setExplanationLoading(true);

                const shapResponse = await getExplanation(
                    response.transaction_id
                );

                setExplanation(shapResponse);

            } catch (err) {
                setExplanationError(
                    err.response?.data?.detail ||
                    "Unable to load SHAP explanation."
                );

            } finally {
                setExplanationLoading(false);
            }

        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Unable to connect to FraudShield AI backend."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fraud-detection">

            <div className="page-heading">
                <div>
                    <h1>Fraud Detection</h1>
                    <p>
                        Analyze transaction features using XGBoost AI.
                    </p>
                </div>
            </div>

            <div className="detection-card">

                <h2>Transaction Analysis</h2>

                <p>
                    Enter 30 transaction features separated by commas.
                    Use the dataset's original feature order.
                </p>

                <form onSubmit={handlePrediction}>

                    <label>Transaction Features</label>

                    <textarea
                        rows="7"
                        value={features}
                        onChange={(e) => setFeatures(e.target.value)}
                        placeholder="Enter 30 numeric values separated by commas..."
                    />

                    <button type="submit" disabled={loading}>

                        {loading ? (
                            <>
                                <Loader2 size={18} />
                                Analyzing...
                            </>
                        ) : (
                            <>
                                <ShieldAlert size={18} />
                                Analyze Transaction
                            </>
                        )}

                    </button>

                </form>

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                {result && (
                    <div className={`result-card ${
                        result.prediction === "Fraud"
                            ? "fraud-result"
                            : "genuine-result"
                    }`}>

                        {result.prediction === "Fraud" ? (
                            <ShieldAlert size={40} />
                        ) : (
                            <ShieldCheck size={40} />
                        )}

                        <h2>{result.prediction} Transaction</h2>

                        <p>
                            Transaction ID: {result.transaction_id}
                        </p>

                        <p>
                            Fraud Probability:{" "}
                            {(result.fraud_probability * 100).toFixed(2)}%
                        </p>

                        <p>
                            Detection Threshold: {result.threshold}
                        </p>

                    </div>
                )}

                {result && (
                    <div
                        className="detection-card"
                        style={{ marginTop: "25px" }}
                    >

                        <h2>
                            <Brain
                                size={22}
                                style={{ verticalAlign: "middle" }}
                            />
                            {" "}AI Explanation (SHAP)
                        </h2>

                        <p>
                            Top features influencing this transaction's prediction.
                        </p>

                        {explanationLoading && (
                            <p>
                                <Loader2 size={18} />
                                Generating explanation...
                            </p>
                        )}

                        {explanationError && (
                            <div className="error-message">
                                {explanationError}
                            </div>
                        )}

                        {explanation && (
                            <>

                                <ShapChart
                                    features={explanation.top_features}
                                />

                                {explanation.top_features.map((item, index) => (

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

                                        <p>
                                            Feature Value: {item.value}
                                        </p>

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

                            </>
                        )}

                    </div>
                )}

            </div>

        </div>
    );
}

export default FraudDetection;