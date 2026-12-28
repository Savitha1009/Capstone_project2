
import React, { useState } from "react";

function MedicineForm({ onSubmit, userId }) {
    const [form, setForm] = useState({
        medicineName: "",
        dosage: "",
        date: "",
        time: "",
        notes: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        onSubmit({
            ...form,
            userId: userId
        });

        setForm({
            medicineName: "",
            dosage: "",
            date: "",
            time: "",
            notes: ""
        });
    };

    return (
        <div className="form-container">
            <h2>Add New Medicine</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="medicineName"
                    placeholder="Medicine Name"
                    value={form.medicineName}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="dosage"
                    placeholder="Dosage (500mg)"
                    value={form.dosage}
                    onChange={handleChange}
                    required
                />

                <label>Medicine Date</label>
                <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                />

                <label>Medicine Time</label>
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

                <button type="submit">
                    Save Medicine
                </button>
            </form>
        </div>
    );
}

export default MedicineForm;
