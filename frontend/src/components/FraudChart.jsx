import { useEffect, useState } from "react";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Legend
} from "recharts";

import { getDashboardStats } from "../services/api";

const COLORS = ["#16a34a", "#ef4444"];

function FraudChart() {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

   useEffect(() => {
    fetchChartData();

    const interval = setInterval(() => {
        fetchChartData();
    }, 5000);

    return () => clearInterval(interval);
}, []);

    const fetchChartData = async () => {
        try {
            const stats = await getDashboardStats();

            setData([
                {
                    name: "Genuine",
                    value: stats.genuine_transactions
                },
                {
                    name: "Fraud",
                    value: stats.fraud_transactions
                }
            ]);

        } catch (error) {
            console.error("Chart API Error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="chart-card">

            <div className="chart-heading">
                <h3>Transaction Distribution</h3>
                <p>Live database transaction distribution</p>
            </div>

            <div className="chart-container">

                {loading ? (
                    <p>Loading chart...</p>
                ) : data.every(item => item.value === 0) ? (
                    <p>No transactions available yet.</p>
                ) : (

                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>

                            <Pie
                                data={data}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={100}
                                label
                            >
                                {data.map((entry, index) => (
                                    <Cell
                                        key={entry.name}
                                        fill={COLORS[index]}
                                    />
                                ))}
                            </Pie>

                            <Tooltip />
                            <Legend />

                        </PieChart>
                    </ResponsiveContainer>

                )}

            </div>

        </div>
    );
}

export default FraudChart;