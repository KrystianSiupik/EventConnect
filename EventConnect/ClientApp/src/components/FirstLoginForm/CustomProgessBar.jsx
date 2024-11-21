import React from "react";

const CustomProgessBar = ({ currentStep, totalSteps }) => {
  return (
    <div className="flex items-center justify-center gap-4">
      {/* Generujemy kółka */}
      {Array.from({ length: totalSteps }, (_, index) => (
        <div
          key={index}
          className={`w-6 h-6 rounded-full border-2 ${
            index <= currentStep
              ? "bg-red-600 border-red-600 -translate-y-2"
              : "bg-gray-300 border-gray-400"
          }`}
        ></div>
      ))}
    </div>
  );
};

export default CustomProgessBar;
