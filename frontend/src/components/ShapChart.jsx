import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    ReferenceLine,
    Cell
} from "recharts";

function ShapChart({ features }) {

    if (!features || features.length === 0) {
        return null;
    }

    const data = features.map(item => ({
        feature: item.feature,
        shap_value: item.shap_value
    }));

    return (
        <div style={{ width: "100%", height: 400, marginTop: "20px" }}>

            <h3>SHAP Feature Impact</h3>

            <ResponsiveContainer width="100%" height="90%">

                <BarChart
                    data={data}
                    layout="vertical"
                    margin={{ left: 20, right: 30 }}
                >

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis type="number" />

                    <YAxis
                        type="category"
                        dataKey="feature"
                        width={70}
                    />

                    <Tooltip />

                    <ReferenceLine x={0} stroke="#888" />

                    <Bar dataKey="shap_value">

                        {data.map((entry, index) => (
                            <Cell
                                key={index}
                                fill={
                                    entry.shap_value >= 0
                                        ? "#ef4444"
                                        : "#22c55e"
                                }
                            />
                        ))}

                    </Bar>

                </BarChart>

            </ResponsiveContainer>

        </div>
    );
}

export default ShapChart;