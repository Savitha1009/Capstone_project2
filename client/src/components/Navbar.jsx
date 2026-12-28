
import React from "react";

function Navbar({ onDashboard, onAddMedicine, onLogout }) {
    return (
        <nav className="navbar">
            <h2>💊 Medicine Reminder</h2>

            <div>
                <button onClick={onDashboard}>
                    Dashboard
                </button>

                <button onClick={onAddMedicine}>
                    Add Medicine
                </button>

                <button onClick={onLogout}>
                    Logout
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
