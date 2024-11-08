import React from "react";
import { imagesImports } from "../utilities/imagesImports";

const Events = () => {
  return (
    <div className="flex justify-center items-center">
      <img
        src={imagesImports.ArrowLeft}
        alt="Left Arrow"
        className="absolute top-2 left-0 z-[999]  bg-black cursor-pointer w-12 h-12"
        onClick={() => window.history.back()}
      />
      <img src={imagesImports.Where} alt="" />
    </div>
  );
};

export default Events;
