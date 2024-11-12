import React from "react";
import { useNavigate } from "react-router-dom";
import CustomButton from "./CustomButton";

const Navbar = () => {
  const isLogged = localStorage.getItem("authToken");
  const navigate = useNavigate();

  const goToHome = () => navigate("/");
  const goToEvents = () => navigate("/events");
  const goToSupport = () => {
    window.location.href = "#support";
  };

  const goToLogin = () => navigate("/login");
  const goToLogout = () => {
    navigate("/login");
  };
  const goToRegister = () => navigate("/register");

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
          {isLogged ? (
            <CustomButton
              Customstyle={{ fontWeight: "bold" }}
              filled
              buttonAction={goToLogout} // Powinno być goToLogout, jeśli to funkcja wylogowywania
            >
              Logout
            </CustomButton>
          ) : (
            <CustomButton
              Customstyle={{ fontWeight: "bold" }}
              filled
              buttonAction={goToLogin} // Powinno być goToLogin, jeśli to funkcja logowania
            >
              Login
            </CustomButton>
          )}
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
