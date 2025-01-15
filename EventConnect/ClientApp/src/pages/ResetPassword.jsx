import React, { useState } from "react";
//import axios from "axios";
import axiosInstance from '../api/axiosInstance';
import { useLocation } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import * as yup from "yup";

const ResetPasswordForm = () => {
    const [message, setMessage] = useState("");
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const token = queryParams.get("token");
    const email = queryParams.get("email");

    const initialValues = {
        newPassword: "",
        confirmPassword: "",
    };

    const validationSchema = yup.object().shape({
        newPassword: yup
            .string()
            .required("New password is required")
            .min(12, "Password is too short")
            .max(50, "Password is too long"),
        confirmPassword: yup
            .string()
            .oneOf([yup.ref("newPassword"), null], "Passwords must match")
            .required("Confirm password is required"),
    });

    const handleSubmit = async (values) => {
        if (values.newPassword !== values.confirmPassword) {
            setMessage("Passwords do not match.");
            return;
        }
        try {
            await axiosInstance.post("https://localhost:7127/api/account/reset-password", {
                token,
                email,
                newPassword: values.newPassword,
                confirmPassword: values.confirmPassword,
            });
            setMessage("Password reset successful.");
        } catch (error) {
            setMessage("Error resetting password.");
        }
    };

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
        >
            {({ errors, touched }) => (
                <Form>
                    <div>
                        <Field
                            type="password"
                            name="newPassword"
                            placeholder="Enter your new password"
                            className={`w-full p-3 bg-transparent border border-white rounded-lg outline-none text-black placeholder-gray-400 ${touched.newPassword && errors.newPassword
                                    ? "border-red-500"
                                    : "border-white"
                                }`}
                        />
                        {touched.newPassword && errors.newPassword && (
                            <div className="text-red-500 text-sm">{errors.newPassword}</div>
                        )}
                    </div>
                    <div>
                        <Field
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm your new password"
                            className={`w-full p-3 bg-transparent border border-white rounded-lg outline-none text-black placeholder-gray-400 ${touched.confirmPassword && errors.confirmPassword
                                    ? "border-red-500"
                                    : "border-white"
                                }`}
                        />
                        {touched.confirmPassword && errors.confirmPassword && (
                            <div className="text-red-500 text-sm">{errors.confirmPassword}</div>
                        )}
                    </div>
                    <button type="submit">Reset Password</button>
                    {message && <p>{message}</p>}
                </Form>
            )}
        </Formik>
    );
};

export default ResetPasswordForm;
