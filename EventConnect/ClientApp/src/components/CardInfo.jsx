import React from "react";

const CardInfo = ({
  heading,
  children,
  Customstyle,
  isRed,
  headingStyle,
  paragraphStyle,
}) => {
  return (
    <div
      style={{ ...Customstyle }}
      className={`flex flex-col gap-2 ${
        isRed ? "bg-red-600" : ""
      }  w-[20%] text-white p-4 rounded-md`}
    >
      <div className="text-[3rem]" style={{ ...headingStyle }}>
        {heading}
      </div>
      <p className="text-[2.25rem] font-light" style={{ ...paragraphStyle }}>
        {children}
      </p>
    </div>
  );
};

export default CardInfo;
