import { Bell, Search, UserCircle } from "lucide-react";

function Navbar() {

    return (
        <header className="navbar">

            <div className="navbar-title">
                <h2>Fraud Detection System</h2>
                <p>Monitor and analyze financial transactions</p>
            </div>

            <div className="navbar-actions">

                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search transactions..."
                    />
                </div>

                <button className="notification-btn">
                    <Bell size={21} />
                </button>

                <div className="profile">
                    <UserCircle size={32} />
                    <div>
                        <h4>Admin</h4>
                        <span>Administrator</span>
                    </div>
                </div>

            </div>

        </header>
    );
}

export default Navbar;