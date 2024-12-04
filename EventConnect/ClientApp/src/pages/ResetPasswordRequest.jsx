import React, { useState } from "react";
import axios from "axios";

const RequestPasswordResetForm = () => {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("https://localhost:7127/api/account/request-password-reset", {email});
            setMessage("Password reset email sent.");
        } catch (error) {
            setMessage("Error sending password reset email.");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
            />
            <button type="submit">Request Password Reset</button>
            {message && <p>{message}</p>}
        </form>
    );
};

export default RequestPasswordResetForm;
