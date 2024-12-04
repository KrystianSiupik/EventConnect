import React, { useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";

const ResetPasswordForm = () => {
    const [newPassword, setNewPassword] = useState("");
    const [message, setMessage] = useState("");
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const token = queryParams.get("token");
    const email = queryParams.get("email");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("https://localhost:7127/api/account/reset-password", { token, email, newPassword });
            setMessage("Password reset successful.");
        } catch (error) {
            setMessage("Error resetting password.");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter your new password"
                required
            />
            <button type="submit">Reset Password</button>
            {message && <p>{message}</p>}
        </form>
    );
};

export default ResetPasswordForm;
