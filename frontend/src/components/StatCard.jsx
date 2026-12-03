function StatCard({ title, value, icon: Icon, color, description }) {

    return (
        <div className="stat-card">

            <div className="stat-card-top">
                <div>
                    <p>{title}</p>
                    <h2>{value}</h2>
                </div>

                <div
                    className="stat-icon"
                    style={{ backgroundColor: color }}
                >
                    <Icon size={24} color="#ffffff" />
                </div>
            </div>

            <div className="stat-description">
                {description}
            </div>

        </div>
    );
}

export default StatCard;