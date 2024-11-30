import React, { useState } from "react";
import CustomProgessBar from "./CustomProgessBar";
import { useMultiStepHook } from "../../hooks/useMultiStepHook";
import InfoForInformationForm from "./InfoForInformationForm";
import UserDescription from "./UserDescription";
import UserHobby from "./UserHobby";
import axios from "axios";

const UserInformationForm = () => {
    const [hobbies, setHobbies] = useState([]);
    const [description, setDescription] = useState("");
    const [isFirstLogin, setIsFirstLogin] = useState(true);

    const { steps, currentStepIndex, step, isFirstStep, isLastStep, back, next } =
        useMultiStepHook([
            <InfoForInformationForm />,
            <UserHobby setHobbies={setHobbies} />,
            <UserDescription setDescription={setDescription} />,
        ]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isLastStep) {
            next();
        } else {
            try {
                console.log("Submitting form with data:", {
                    hobbyIds: hobbies,
                    description: description,
                });

                const token = localStorage.getItem("authToken");

                const response = await axios.post("https://localhost:7127/api/account/assign-hobbies-and-description", {
                    hobbyIds: hobbies,
                    description: description,
                }, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setIsFirstLogin(response.data.isFirstLogin);
                alert("Form submitted successfully!");
            } catch (error) {
                console.error("Error submitting form:", error);
                alert("Error submitting form. Please try again.");
            }
        }
    };

    return (
        <div className="relative h-[80vh] w-[40vw] border-white border-2 text-white gradient-bg">
            <div className="flex flex-col items-center justify-center w-full h-full gap-4 relative z-10 bg-black">
                <CustomProgessBar
                    currentStep={currentStepIndex}
                    totalSteps={steps.length}
                />
                <div className="flex flex-col items-center">
                    <form
                        action=""
                        className="flex flex-col items-center gap-4 w-full"
                        onSubmit={handleSubmit}
                    >
                        {step}
                        <div className="flex gap-4 mt-4">
                            {!isFirstStep && (
                                <button
                                    type="button"
                                    onClick={back}
                                    className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-500"
                                >
                                    Back
                                </button>
                            )}
                            <button
                                type="submit"
                                className={`px-4 py-2 rounded ${isLastStep
                                    ? "bg-green-600 hover:bg-green-500"
                                    : "bg-blue-600 hover:bg-blue-500"
                                    } text-white`}
                            >
                                {isLastStep ? "Submit" : "Next"}
                            </button>
                        </div>
                    </form>
                    {!isFirstLogin && (
                        <p className="text-green-500 mt-4">First login completed successfully!</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserInformationForm;
