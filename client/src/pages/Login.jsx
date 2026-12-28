
import React, { useState } from "react";
import { loginUser } from "../services/api";

function Login({ onLogin }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const result = await loginUser({ name, email });
            onLogin(result.user);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="login-container">
            <form className="login-box" onSubmit={handleSubmit}>
                <h1>💊 Medicine Reminder</h1>
                <p>Login to manage your medicines</p>

                <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <button type="submit">Login</button>

                {error && <p className="error">{error}</p>}
            </form>
        </div>
    );
}

export default Login;
