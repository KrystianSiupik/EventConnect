import React from "react";
import CustomProgessBar from "./CustomProgessBar";
import CustomSelectionBar from "./CustomSelectionBar";
import { useMultiStepHook } from "../../hooks/useMultiStepHook";
import Navbar from "../Navbar";
import InfoForInformationForm from "./InfoForInformationForm";
import UserDescription from "./UserDescription";
import UserHobby from "./UserHobby";

const isFirstLogin = true;

const UserInformationForm = () => {
  const { steps, currentStepIndex, step, isFirstStep, isLastStep, back, next } =
    useMultiStepHook([
      <InfoForInformationForm />,
      <UserHobby />,
      <UserDescription />,
    ]);

  return (
    <div className="relative h-[80vh] w-[40vw] border-white border-2   text-white gradient-bg">
      <div className="flex flex-col items-center justify-center  w-full h-full gap-4 relative z-10 bg-black">
        <CustomProgessBar
          currentStep={currentStepIndex}
          totalSteps={steps.length}
        />
        <div className="flex flex-col items-center">
          <form
            action=""
            className="flex flex-col items-center gap-4 w-full"
            onSubmit={(e) => {
              e.preventDefault();
              if (!isLastStep) {
                next();
              } else {
                alert("Form submitted successfully!");
              }
            }}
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
                className={`px-4 py-2 rounded ${
                  isLastStep
                    ? "bg-green-600 hover:bg-green-500"
                    : "bg-blue-600 hover:bg-blue-500"
                } text-white`}
              >
                {isLastStep ? "Submit" : "Next"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserInformationForm;
