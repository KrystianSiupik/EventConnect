import React from "react";
import { Formik, Form, Field } from "formik";
import * as yup from "yup";
import CustomButton from "../components/CustomButton";
import { imagesImports } from "../utilities/imagesImports";
import { useNavigate } from "react-router-dom";
//import axios from "axios";
import axiosInstance from '../api/axiosInstance';

const RegisterForm = () => {
    const navigate = useNavigate();

    const goToLogin = () => navigate("/login");

    const initialValues = {
        email: "",
        password: "",
        confirmPassword: "",
        firstName: "",
        lastName: "",
    };

    const validationSchema = yup.object().shape({
        firstName: yup
            .string()
            .required("First name is required")
            .min(2, "Too short")
            .max(50, "Too long"),
        lastName: yup
            .string()
            .required("Last name is required")
            .min(2, "Too short")
            .max(50, "Too long"),
        email: yup
            .string()
            .email("Invalid email format")
            .required("Email is required"),
        password: yup
            .string()
            .required("Password is required")
            .min(6, "Password is too short")
            .max(50, "Password is too long"),
        confirmPassword: yup
            .string()
            .oneOf([yup.ref("password"), null], "Passwords must match")
            .required("Confirm password is required"),
    });

    const onSubmit = (values) => {
        console.log("Form data", values);
        axiosInstance
            .post("https://localhost:7127/api/account/register", values)
            .then((response) => {
                alert(response.data); // Wyswietl komunikat z odpowiedzi serwera
                navigate("/login");
            })
            .catch((error) => {
                console.error("Registration error:", error);
            });
    };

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
                        onSubmit={onSubmit}
                    >
                        {({ errors, touched, isValid, isSubmitting }) => (
                            <Form className="space-y-4 w-full max-w-sm px-4 flex flex-col gap-1">
                                <div>
                                    <Field
                                        type="text"
                                        name="firstName"
                                        placeholder="Your First Name..."
                                        className={`w-full p-3 bg-transparent border border-white rounded-lg outline-none text-white placeholder-gray-400 ${touched.firstName && errors.firstName
                                                ? "border-red-500"
                                                : "border-white"
                                            }`}
                                    />
                                </div>

                                {/* Last Name */}
                                <div>
                                    <Field
                                        type="text"
                                        name="lastName"
                                        placeholder="Your Last Name..."
                                        className={`w-full p-3 bg-transparent border border-white rounded-lg outline-none text-white placeholder-gray-400 ${touched.lastName && errors.lastName
                                                ? "border-red-500"
                                                : "border-white"
                                            }`}
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <Field
                                        type="email"
                                        name="email"
                                        placeholder="Your Email..."
                                        className={`w-full p-3 bg-transparent border border-white rounded-lg outline-none text-white placeholder-gray-400 ${touched.email && errors.email
                                                ? "border-red-500"
                                                : "border-white"
                                            }`}
                                    />
                                </div>

                                {/* Password */}
                                <div>
                                    <Field
                                        type="password"
                                        name="password"
                                        placeholder="Your Password..."
                                        className={`w-full p-3 bg-transparent border border-white rounded-lg outline-none text-white placeholder-gray-400 ${touched.password && errors.password
                                                ? "border-red-500"
                                                : "border-white"
                                            }`}
                                    />
                                </div>

                                {/* Confirm Password */}
                                <div>
                                    <Field
                                        type="password"
                                        name="confirmPassword"
                                        placeholder="Confirm Your Password..."
                                        className={`w-full p-3 bg-transparent border border-white rounded-lg outline-none text-white placeholder-gray-400 ${touched.confirmPassword && errors.confirmPassword
                                                ? "border-red-500"
                                                : "border-white"
                                            }`}
                                    />
                                </div>

                                {/* Submit Button */}
                                <div className="flex flex-col gap-2 my-4 items-center">
                                    <CustomButton
                                        outline={true}
                                        type="submit"
                                        disabled={isSubmitting || !isValid}
                                        Customstyle={{ width: "150px" }}
                                    >
                                        Register
                                    </CustomButton>
                                    <CustomButton
                                        outline={true}
                                        type="button"
                                        Customstyle={{ width: "150px" }}
                                    >
                                        <img src={imagesImports.Google} className="h-6" alt="" />{" "}
                                        Google
                                    </CustomButton>
                                </div>

                                {/* Error Handling */}
                                <div className="mt-4 text-red-500 text-sm">
                                    {errors.firstName && touched.firstName && (
                                        <div>{errors.firstName}</div>
                                    )}
                                    {!errors.firstName && errors.lastName && touched.lastName && (
                                        <div>{errors.lastName}</div>
                                    )}
                                    {!errors.firstName &&
                                        !errors.lastName &&
                                        errors.email &&
                                        touched.email && <div>{errors.email}</div>}
                                    {!errors.firstName &&
                                        !errors.lastName &&
                                        !errors.email &&
                                        errors.password &&
                                        touched.password && <div>{errors.password}</div>}
                                    {!errors.firstName &&
                                        !errors.lastName &&
                                        !errors.email &&
                                        !errors.password &&
                                        errors.confirmPassword &&
                                        touched.confirmPassword && (
                                            <div>{errors.confirmPassword}</div>
                                        )}
                                </div>
                            </Form>
                        )}
                    </Formik>

                    <div className="flex flex-row gap-4 text-white justify-between">
                        <p>I forgot my password</p>
                        <button onClick={goToLogin}>I have an account</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegisterForm;

