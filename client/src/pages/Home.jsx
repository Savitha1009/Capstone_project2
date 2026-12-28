
import React from "react";

function Home({ user, medicines, onNavigate }) {
    const today = new Date().toLocaleDateString("en-CA");

    const todayMedicines = medicines.filter(
        (medicine) => medicine.date === today
    );

    const taken = medicines.filter(
        (medicine) => medicine.status === "Taken"
    ).length;

    return (
        <div className="container">

            <div className="home-banner">
                <h1>Welcome, {user.name}! 👋</h1>
                <p>
                    Welcome to your Medicine Reminder Application.
                    Manage your daily medicines easily.
                </p>

                <button onClick={() => onNavigate("add")}>
                    + Add Medicine
                </button>
            </div>

            <h2>Medicine Overview</h2>

            <div className="stats">

                <div className="stat-card">
                    <h2>{medicines.length}</h2>
                    <p>Total Medicines</p>
                </div>

                <div className="stat-card">
                    <h2>{todayMedicines.length}</h2>
                    <p>Today's Medicines</p>
                </div>

                <div className="stat-card">
                    <h2>{taken}</h2>
                    <p>Medicines Taken</p>
                </div>

            </div>

            <div className="home-actions">
                <button onClick={() => onNavigate("dashboard")}>
                    View Dashboard
                </button>

                <button onClick={() => onNavigate("add")}>
                    Add New Medicine
                </button>
            </div>

        </div>
    );
}

export default Home;
