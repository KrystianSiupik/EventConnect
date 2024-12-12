import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as yup from "yup";
import CustomButton from "./CustomButton";
import { imagesImports } from "../utilities/imagesImports";
import axios from "axios";

const ContactForm = () => {
    const initialValues = {
        name: "",
        email: "",
        text: "",
    };

    const validationSchema = yup.object().shape({
        name: yup
            .string()
            .required("Name is required")
            .min(2, "Too short")
            .max(50, "Too long"),
        email: yup
            .string()
            .email("Invalid email format")
            .required("Email is required"),
        text: yup
            .string()
            .required("Message is required")
            .min(5, "Minimum 5 characters")
            .max(300, "Maximum 300 characters"),
    });

    const onSubmit = async (values, { setSubmitting, setErrors }) => {
        try {
            const response = await axios.post("https://localhost:7127/api/message", values);
            console.log("Form data", response.data);
            alert("Message sent successfully.");
        } catch (error) {
            if (error.response && error.response.data) {
                setErrors({ api: error.response.data });
            } else {
                console.error("Error sending message", error);
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="flex flex-row justify-between items-center" id="support">
            <div className="flex flex-col gap-4">
                <h1 className="text-[7rem] text-white font-bold">
                    Any <br /> questions?
                    <br /> Send <br />a message
                </h1>
                <p className="text-[#D9D9D9]">We answer ASAP</p>
                <CustomButton outline={true} Customstyle={{ width: "130px" }}>
                    Send <img src={imagesImports.Send} alt="Send" className="h-6 ml-2" />
                </CustomButton>
            </div>

            <div className="flex flex-col w-[50%] min-h-screen flex items-center justify-center bg-black text-white">
                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={onSubmit}
                >
                    {({ errors, touched, isValid, isSubmitting }) => (
                        <Form className="space-y-4 w-full max-w-sm p-4">
                            <Field
                                type="text"
                                name="name"
                                placeholder="Your Name..."
                                className="w-full p-3 bg-transparent border border-white rounded-lg outline-none text-white placeholder-gray-400"
                            />

                            <Field
                                type="email"
                                name="email"
                                placeholder="E-Mail..."
                                className="w-full p-3 bg-transparent border border-white rounded-lg outline-none text-white placeholder-gray-400"
                            />

                            <Field
                                as="textarea"
                                name="text"
                                placeholder="Your message..."
                                className="w-full p-3 bg-transparent border border-white rounded-lg outline-none text-white placeholder-gray-400 h-32"
                            />

                            <div className="flex justify-between items-center mt-6 text-gray-400">
                                <div className="flex items-center gap-2">
                                    <img src={imagesImports.Message} alt="Email" />
                                    <span>jakisemail@pl</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <img src={imagesImports.Phone} alt="Phone" />
                                    <span>+123 456 789</span>
                                </div>
                            </div>

                            <CustomButton
                                type="submit"
                                outline={false}
                                Customstyle={{ width: "100%" }}
                                disabled={!isValid || isSubmitting}
                            >
                                Send Message
                            </CustomButton>

                            {/* Wyświetlanie tylko jednego komunikatu o błędzie */}
                            <div className="mt-4 text-red-500 text-sm">
                                {errors.api && <div>{errors.api}</div>}
                                {errors.name && touched.name && <div>{errors.name}</div>}
                                {!errors.name && errors.email && touched.email && (
                                    <div>{errors.email}</div>
                                )}
                                {!errors.name &&
                                    !errors.email &&
                                    errors.text &&
                                    touched.text && <div>{errors.text}</div>}
                            </div>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
};

export default ContactForm;
