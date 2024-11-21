import React from "react";

import Navbar from "../components/Navbar";
import UserInformationForm from "../components/FirstLoginForm/UserInformationForm";

const isFirstLogin = true;

const Events = () => {
  return (
    <div className="w-full h-full bg-black z-[-1]">
      <Navbar />
      <div className="w-[100vw] h-[100vh] ">
        {/* Ogólnie wrapper dla calej strony a nie tylko dla userInfo */}

        {isFirstLogin && (
          <div className="w-[100vw] h-[100vh] flex justify-center items-center">
            <UserInformationForm />{" "}
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
