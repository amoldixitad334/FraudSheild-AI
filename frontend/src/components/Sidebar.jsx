import {
    LayoutDashboard,
    ShieldAlert,
    History,
    Settings,
    ShieldCheck
} from "lucide-react";

function Sidebar({ activePage, setActivePage }) {

    const menuItems = [
        {
            name: "Dashboard",
            icon: LayoutDashboard
        },
        {
            name: "Fraud Detection",
            icon: ShieldAlert
        },
        {
            name: "Transaction History",
            icon: History
        },
        {
            name: "Settings",
            icon: Settings
        }
    ];

    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <ShieldCheck size={32} />
                <h2>FraudShield <span>AI</span></h2>
            </div>

            <p className="menu-heading">MAIN MENU</p>

            <nav>
                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.name}
                            className={`menu-item ${
                                activePage === item.name ? "active" : ""
                            }`}
                            onClick={() => setActivePage(item.name)}
                        >
                            <Icon size={20} />
                            <span>{item.name}</span>
                        </button>
                    );
                })}
            </nav>

            <div className="sidebar-footer">
                <ShieldCheck size={18} />
                <span>Fraud Protection Active</span>
            </div>

        </aside>
    );
}

export default Sidebar;