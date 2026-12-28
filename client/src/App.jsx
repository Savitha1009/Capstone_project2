
import React, { useState } from "react";

import Login from "./pages/Login";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import AddMedicine from "./pages/AddMedicine";

import { getMedicines } from "./services/api";

import "./App.css";

function App() {

    const [user, setUser] = useState(null);
    const [page, setPage] = useState("home");
    const [medicines, setMedicines] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // Load medicines
    const loadMedicines = async (userId) => {
        try {
            setLoading(true);
            setError("");

            const data = await getMedicines(userId);

            setMedicines(
                Array.isArray(data) ? data : data.medicines || []
            );

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Login success
    const handleLogin = async (userData) => {
        setUser(userData);
        setPage("home");

        await loadMedicines(userData._id);
    };

    // Logout
    const handleLogout = () => {
        setUser(null);
        setPage("home");
        setMedicines([]);
        setError("");
    };

    // After adding medicine
    const handleMedicineAdded = async () => {
        await loadMedicines(user._id);
        setPage("dashboard");
    };

    // Before login show Login page
    if (!user) {
        return <Login onLogin={handleLogin} />;
    }

    return (
        <div className="app">

            {/* NAVIGATION BAR */}
            <header className="navbar">

                <h2>💊 Medicine Reminder</h2>

                <nav className="nav-buttons">

                    <button onClick={() => setPage("home")}>
                        Home
                    </button>

                    <button onClick={() => setPage("dashboard")}>
                        Dashboard
                    </button>

                    <button onClick={() => setPage("add")}>
                        Add Medicine
                    </button>

                    <button onClick={() => setPage("myMedicines")}>
                        My Medicines
                    </button>

                    <button onClick={handleLogout}>
                        Logout
                    </button>

                </nav>

            </header>

            {/* LOADING */}
            {loading && (
                <p style={{ textAlign: "center" }}>
                    Loading...
                </p>
            )}

            {/* ERROR */}
            {error && (
                <p className="error">{error}</p>
            )}

            {/* HOME PAGE */}
            {page === "home" && (
                <Home
                    user={user}
                    medicines={medicines}
                    onNavigate={setPage}
                />
            )}

            {/* DASHBOARD PAGE */}
            {page === "dashboard" && (
                <Dashboard user={user} />
            )}

            {/* ADD MEDICINE PAGE */}
            {page === "add" && (
                <AddMedicine
                    user={user}
                    onAdded={handleMedicineAdded}
                />
            )}

            {/* MY MEDICINES PAGE */}
            {page === "myMedicines" && (
                <div className="container">

                    <h1>My Medicines</h1>

                    {medicines.length === 0 ? (
                        <p>No medicines added yet.</p>
                    ) : (

                        <div className="medicine-list">

                            {medicines.map((medicine) => (

                                <div
                                    className="medicine-card"
                                    key={medicine._id}
                                >

                                    <h3>
                                        💊 {medicine.medicineName}
                                    </h3>

                                    <p>
                                        <strong>Dosage:</strong> {medicine.dosage}
                                    </p>

                                    <p>
                                        <strong>Date:</strong> {medicine.date}
                                    </p>

                                    <p>
                                        <strong>Time:</strong> {medicine.time}
                                    </p>

                                    <p>
                                        <strong>Notes:</strong> {medicine.notes || "No notes"}
                                    </p>

                                    <p>
                                        <strong>Status:</strong> {medicine.status}
                                    </p>

                                </div>

                            ))}

                        </div>
                    )}

                </div>
            )}

        </div>
    );
}

export default App;
