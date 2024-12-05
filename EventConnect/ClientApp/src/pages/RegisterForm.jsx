import React, { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import * as yup from "yup";
import CustomButton from "../components/CustomButton";
import { imagesImports } from "../utilities/imagesImports";

const ResetPasswordForm = () => {
    const [message, setMessage] = useState("");
    const location = useLocation();
    const navigate = useNavigate();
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
            await axios.post("https://localhost:7127/api/account/reset-password", {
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

    const goToLogin = () => navigate("/login");

    return (
        <div className="w-full h-[100vh] bg-black flex justify-center items-center relative">
            <img
                src={imagesImports.ArrowLeft}
                alt="Left Arrow"
                className="absolute top-2 left-0 z-[999] text-white cursor-pointer w-12 h-12"
                onClick={() => window.history.back()}
            />
            <div className="border-[#191818] border-2 py-2 px-[80px] shadow-custom-inset rounded-xl">
                <div className="flex flex-col justify-center items-center w-full">
                    <img
                        src={imagesImports.Logo}
                        alt="Logo"
                        className="w-[200px] h-[200px]"
                    />
                    <Formik
                        initialValues={initialValues}
                        validationSchema={validationSchema}
                        onSubmit={handleSubmit}
                    >
                        {({ errors, touched }) => (
                            <Form className="space-y-4 w-full max-w-sm px-4 flex flex-col gap-1">
                                <div>
                                    <Field
                                        type="password"
                                        name="newPassword"
                                        placeholder="Enter your new password"
                                        className={`w-full p-3 bg-transparent border border-white rounded-lg outline-none text-white placeholder-gray-400 ${touched.newPassword && errors.newPassword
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
                                        className={`w-full p-3 bg-transparent border border-white rounded-lg outline-none text-white placeholder-gray-400 ${touched.confirmPassword && errors.confirmPassword
                                            ? "border-red-500"
                                            : "border-white"
                                            }`}
                                    />
                                    {touched.confirmPassword && errors.confirmPassword && (
                                        <div className="text-red-500 text-sm">{errors.confirmPassword}</div>
                                    )}
                                </div>
                                <div className="flex flex-col gap-2 my-4 items-center">
                                    <CustomButton
                                        outline={true}
                                        type="submit"
                                        Customstyle={{ width: "150px" }}
                                    >
                                        Reset Password
                                    </CustomButton>
                                </div>
                                {message && <p className="text-red-500 text-sm">{message}</p>}
                            </Form>
                        )}
                    </Formik>
                    <div className="flex flex-row gap-4 text-white justify-between">
                        <button onClick={goToLogin}>I have an account</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResetPasswordForm;

