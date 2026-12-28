
app.post("/api/users/register", async (req, res) => {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: "Name and Email are required"
            });
        }

        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered. Please Login."
            });
        }

        const user = await User.create({
            name: name.trim(),
            email: email.trim().toLowerCase()
        });

        res.status(201).json({
            message: "Registration Successful",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


app.post("/api/users/login", async (req, res) => {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: "Name and Email are required"
            });
        }

        let user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found. Please Register."
            });
        }

        // Update name with the entered name
        user.name = name.trim();
        await user.save();

        res.status(200).json({
            message: "Login Successful",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
