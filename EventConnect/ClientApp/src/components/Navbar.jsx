import React from "react";
import { useNavigate } from "react-router-dom"; // Importujemy useNavigate
import CustomButton from "./CustomButton";

const Navbar = () => {
  const navigate = useNavigate(); // Hook do nawigacji

  // Funkcje do nawigowania po kliknięciu
  const goToHome = () => navigate("/");
  const goToEvents = () => navigate("/events");
  const goToSupport = () => {
    window.location.href = "#support";
  };
  const goToLogin = () => navigate("/login");

  return (
    <nav className="flex justify-between w-full items-center p-4 text-white">
      <ul className="flex flex-row items-center gap-4 cursor-pointer">
        <li className="hover:text-gray-200" onClick={goToHome}>
          <h3>
            <strong>Event</strong>Connect
          </h3>
        </li>
        <li className="hover:text-gray-200" onClick={goToHome}>
          Home
        </li>
        <li className="hover:text-gray-200" onClick={goToEvents}>
          Events
        </li>
      </ul>
      <ul className="flex flex-row items-center gap-4 cursor-pointer">
        <li className="hover:text-gray-200" onClick={goToSupport}>
          Support
        </li>
        <li>
          <CustomButton
            Customstyle={{ fontWeight: "bold" }}
            filled
            buttonAction={goToLogin}
          >
            Login
          </CustomButton>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
