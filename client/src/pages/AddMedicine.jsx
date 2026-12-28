
import React, { useState } from "react";
import { addMedicine } from "../services/api";

function AddMedicine({ user, onAdded }) {
    const [form, setForm] = useState({
        medicineName: "",
        dosage: "",
        date: "",
        time: "",
        notes: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        try {
            await addMedicine({
                ...form,
                userId: user._id
            });

            setMessage("Medicine added successfully!");

            setForm({
                medicineName: "",
                dosage: "",
                date: "",
                time: "",
                notes: ""
            });

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="form-container">
            <h1>Add New Medicine</h1>

            <form onSubmit={handleSubmit}>
                <input
                    name="medicineName"
                    placeholder="Medicine Name"
                    value={form.medicineName}
                    onChange={handleChange}
                    required
                />

                <input
                    name="dosage"
                    placeholder="Dosage (Example: 500mg)"
                    value={form.dosage}
                    onChange={handleChange}
                    required
                />

                <label>Date</label>
                <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                />

                <label>Time</label>
                <input
                    type="time"
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="notes"
                    placeholder="Notes"
                    value={form.notes}
                    onChange={handleChange}
                />

                <button type="submit">Save Medicine</button>
            </form>

            {message && <p className="success">{message}</p>}
            {error && <p className="error">{error}</p>}

            <button onClick={onAdded}>Back to Dashboard</button>
        </div>
    );
}

export default AddMedicine;
