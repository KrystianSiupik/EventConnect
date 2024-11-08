import React from "react";
import { imagesImports } from "../utilities/imagesImports";
import CustomButton from "../components/CustomButton";

const LoginForm = () => {
  return (
    <div className="w-full h-[100vh] bg-black flex justify-center items-center relative ">
      <img
        src={imagesImports.ArrowLeft}
        alt="Left Arrow"
        className="absolute top-2 left-0 z-[999]  text-white cursor-pointer w-12 h-12"
        onClick={() => window.history.back()}
      />

      <div className="flex flex-col justify-center items-center w-full ">
        <img src={imagesImports.Logo} alt="Logo" />
        <form class="space-y-4 w-full max-w-sm p-4 flex flex-col gap-2">
          <input
            type="text"
            placeholder="Your Name..."
            class="w-full p-3 bg-transparent border border-white rounded-lg outline-none text-white placeholder-gray-400"
          />
          <input
            type="text"
            placeholder="Your Surname..."
            class="w-full p-3 bg-transparent border border-white rounded-lg outline-none text-white placeholder-gray-400"
          />
          <input
            type="password"
            placeholder="Your Password..."
            class="w-full p-3 bg-transparent border border-white rounded-lg outline-none text-white placeholder-gray-400"
          />
          <input
            type="password"
            placeholder="Confirm Password..."
            class="w-full p-3 bg-transparent border border-white rounded-lg outline-none text-white placeholder-gray-400"
          />
        </form>
        <div className="flex flex-row gap-4 text-white items-center">
          <p>I forgot my password </p> <p>I have account </p>
        </div>
        <div className="flex flex-col gap-2 mt-4">
          <CustomButton outline={true}>Register</CustomButton>
          <CustomButton outline={true}>
            <img src={imagesImports.Google} className="h-6 " alt="" /> Google
          </CustomButton>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
