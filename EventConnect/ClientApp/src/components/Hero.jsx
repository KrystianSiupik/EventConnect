import React from "react";
import CustomButton from "./CustomButton";
import Baner from "./Baner";

const navigateToInfo = () => {
  window.location.href = "#info";
};
const Hero = () => {
  return (
    <div className="flex flex-col justify-center px-4 py-6 ">
      <div className=" text-[8rem] text-white font-semibold leading-tight">
        Create Events. <br />
        <span className="text-red-600"> Connect</span> With The <br />
        People
      </div>
      <CustomButton
        outline={true}
        Customstyle={{ width: "140px", marginTop: "3rem" }}
        buttonAction={navigateToInfo}
      >
        Get Started
      </CustomButton>
    </div>
  );
};

export default Hero;
