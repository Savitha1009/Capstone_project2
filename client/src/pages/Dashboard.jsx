
import React, { useEffect, useState } from "react";
import { getMedicines, deleteMedicine, markMedicineTaken } from "../services/api";
import MedicineList from "../components/MedicineList";

function Dashboard({ user }) {
    const [medicines, setMedicines] = useState([]);
    const [error, setError] = useState("");

    const loadMedicines = async () => {
        try {
            const data = await getMedicines(user._id);
            setMedicines(Array.isArray(data) ? data : data.medicines || []);
            setError("");
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        loadMedicines();
    }, [user._id]);

    const handleDelete = async (id) => {
        try {
            await deleteMedicine(id, user._id);
            loadMedicines();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleTaken = async (id) => {
        try {
            await markMedicineTaken(id, user._id);
            loadMedicines();
        } catch (err) {
            setError(err.message);
        }
    };

    const today = new Date().toLocaleDateString("en-CA");

    const todayMedicines = medicines.filter(
        (medicine) => medicine.date === today
    );

    const takenCount = medicines.filter(
        (medicine) => medicine.status === "Taken"
    ).length;

    return (
        <div className="container">
            <h1>Welcome, {user.name}!</h1>
            <p>Manage your daily medicine schedule.</p>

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
                    <h2>{takenCount}</h2>
                    <p>Medicines Taken</p>
                </div>
            </div>

            <h2>My Medicines</h2>

            {error && <p className="error">{error}</p>}

            <MedicineList
                medicines={medicines}
                onDelete={handleDelete}
                onTaken={handleTaken}
            />
        </div>
    );
}

export default Dashboard;
