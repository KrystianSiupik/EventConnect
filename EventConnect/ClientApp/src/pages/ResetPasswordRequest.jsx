import React, { useState } from "react";
//import axios from "axios";
import axiosInstance from '../api/axiosInstance';
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import * as yup from "yup";
import CustomButton from "../components/CustomButton";
import { imagesImports } from "../utilities/imagesImports";

const RequestPasswordResetForm = () => {
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const initialValues = {
        email: "",
    };

    const validationSchema = yup.object().shape({
        email: yup
            .string()
            .email("Invalid email format")
            .required("Email is required"),
    });

    const handleSubmit = async (values) => {
        try {
            await axiosInstance.post("https://localhost:7127/api/account/request-password-reset", { email: values.email });
            setMessage("Password reset email sent.");
        } catch (error) {
            setMessage("Error sending password reset email.");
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
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        className={`w-full p-3 bg-transparent border border-white rounded-lg outline-none text-white placeholder-gray-400 ${touched.email && errors.email
                                            ? "border-red-500"
                                            : "border-white"
                                            }`}
                                    />
                                    {touched.email && errors.email && (
                                        <div className="text-red-500 text-sm">{errors.email}</div>
                                    )}
                                </div>
                                <div className="flex flex-col gap-2 my-4 items-center">
                                    <CustomButton
                                        outline={true}
                                        type="submit"
                                        Customstyle={{ width: "150px" }}
                                    >
                                        Request Password Reset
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

export default RequestPasswordResetForm;

