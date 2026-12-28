
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const connectDB = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Medicine Schema
const MedicineSchema = new mongoose.Schema({
    medicineName: {
        type: String,
        required: true
    },
    dosage: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    time: {
        type: String,
        required: true
    },
    notes: {
        type: String,
        default: ""
    },
    status: {
        type: String,
        enum: ["Pending", "Taken"],
        default: "Pending"
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
});

const Medicine = mongoose.model("Medicine", MedicineSchema);

// 1. Add Single Medicine
app.post("/api/medicines", async (req, res) => {
    try {
        const {
            medicineName,
            dosage,
            date,
            time,
            notes,
            userId
        } = req.body;

        if (!medicineName || !dosage || !date || !time || !userId) {
            return res.status(400).json({
                message: "Required fields are missing"
            });
        }

        const medicine = new Medicine({
            medicineName,
            dosage,
            date,
            time,
            notes,
            userId
        });

        await medicine.save();

        res.status(201).json({
            message: "Medicine Added Successfully",
            medicine
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 2. Add Multiple Medicines
app.post("/api/medicines/bulk", async (req, res) => {
    try {
        if (!Array.isArray(req.body) || req.body.length === 0) {
            return res.status(400).json({
                message: "Please provide medicine data as an array"
            });
        }

        const medicines = await Medicine.insertMany(req.body);

        res.status(201).json({
            message: "Medicines Added Successfully",
            medicines
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 3. Get All Medicines
app.get("/api/medicines", async (req, res) => {
    try {
        const medicines = await Medicine.find().sort({
            date: 1,
            time: 1
        });

        res.status(200).json(medicines);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 4. Get Medicines by User ID
app.get("/api/medicines/user/:userId", async (req, res) => {
    try {
        const medicines = await Medicine.find({
            userId: req.params.userId
        }).sort({
            date: 1,
            time: 1
        });

        res.status(200).json(medicines);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 5. Get Single Medicine
app.get("/api/medicines/:id/:userId", async (req, res) => {
    try {
        const medicine = await Medicine.findOne({
            _id: req.params.id,
            userId: req.params.userId
        });

        if (!medicine) {
            return res.status(404).json({
                message: "Medicine Not Found"
            });
        }

        res.status(200).json(medicine);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 6. Update Medicine
app.put("/api/medicines/:id/:userId", async (req, res) => {
    try {
        const {
            medicineName,
            dosage,
            date,
            time,
            notes
        } = req.body;

        const medicine = await Medicine.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.params.userId
            },
            {
                medicineName,
                dosage,
                date,
                time,
                notes
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!medicine) {
            return res.status(404).json({
                message: "Medicine Not Found"
            });
        }

        res.status(200).json({
            message: "Medicine Updated Successfully",
            medicine
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 7. Mark Medicine as Taken
app.put("/api/medicines/:id/taken", async (req, res) => {
    try {
        const { userId } = req.body;

        const medicine = await Medicine.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: userId
            },
            {
                status: "Taken"
            },
            {
                new: true
            }
        );

        if (!medicine) {
            return res.status(404).json({
                message: "Medicine Not Found"
            });
        }

        res.status(200).json({
            message: "Medicine Marked as Taken",
            medicine
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 8. Delete Medicine
app.delete("/api/medicines/:id/:userId", async (req, res) => {
    try {
        const medicine = await Medicine.findOneAndDelete({
            _id: req.params.id,
            userId: req.params.userId
        });

        if (!medicine) {
            return res.status(404).json({
                message: "Medicine Not Found"
            });
        }

        res.status(200).json({
            message: "Medicine Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 9. Today's Dashboard
app.get("/api/medicines/dashboard/:userId", async (req, res) => {
    try {
        const today = new Date().toLocaleDateString("en-CA");

        const medicines = await Medicine.find({
            userId: req.params.userId,
            date: today
        }).sort({
            time: 1
        });

        const now = new Date();

        const result = medicines.map((medicine) => {
            const medicineDateTime = new Date(
                `${medicine.date}T${medicine.time}:00`
            );

            let reminderStatus = "Upcoming";

            if (medicine.status === "Taken") {
                reminderStatus = "Taken";
            } else if (medicineDateTime < now) {
                reminderStatus = "Missed";
            } else if (
                medicineDateTime <= new Date(now.getTime() + 5 * 60000)
            ) {
                reminderStatus = "Due Now";
            }

            return {
                ...medicine.toObject(),
                reminderStatus
            };
        });

        res.status(200).json({
            total: result.length,
            medicines: result
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Home Route
app.get("/", (req, res) => {
    res.send("Medicine Server is Running Successfully");
});

// Start Server after MongoDB connection
connectDB()
    .then(() => {
        app.listen(5002, () => {
            console.log("Medicine Server running on port 5002");
        });
    })
    .catch((error) => {
        console.log("Server Error:", error.message);
    });
