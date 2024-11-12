import React from "react";

const CustomButton = ({
  children,
  Customstyle,
  outline,
  filled,
  buttonAction,
}) => {
  return (
    <button
      onClick={buttonAction}
      style={{ ...Customstyle }}
      className={`
        ${
          outline
            ? "border-2 border-white rounded-md text-white hover:bg-white hover:text-black "
            : ""
        }
        ${filled ? "bg-white text-black hover:bg-black hover:text-white" : ""}
        px-4 py-2 rounded-md transition-all flex max-w-[200px] items-center justify-center
      `}
    >
      {children}
    </button>
  );
};

export default CustomButton;
