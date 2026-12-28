
import React from "react";

function MedicineList({ medicines, onDelete, onTaken }) {

    if (!medicines || medicines.length === 0) {
        return (
            <div className="medicine-card">
                <h3>No Medicines Found</h3>
                <p>Start by adding your first medicine.</p>
            </div>
        );
    }

    return (
        <div className="medicine-list">

            {medicines.map((medicine) => (

                <div className="medicine-card" key={medicine._id}>

                    <h3>💊 {medicine.medicineName}</h3>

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

                    {medicine.status !== "Taken" && (
                        <button
                            onClick={() => onTaken(medicine._id)}
                        >
                            Mark as Taken
                        </button>
                    )}

                    <button
                        className="delete-btn"
                        onClick={() => onDelete(medicine._id)}
                    >
                        Delete
                    </button>

                </div>

            ))}

        </div>
    );
}

export default MedicineList;
