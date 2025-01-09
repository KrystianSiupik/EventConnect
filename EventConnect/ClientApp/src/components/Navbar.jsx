import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CustomButton from "./CustomButton";
import { imagesImports } from "../utilities/imagesImports";
import isTokenExpired from "../utilities/isTokenExpired";
import hasRole from "../utilities/authService";
// Przykład importu ikony powiadomienia

const Navbar = () => {
  const token = localStorage.getItem("authToken");
  const isLogged = token && !isTokenExpired(token);
  const navigate = useNavigate();

  // Stan do kontrolowania widoczności rozwijanej listy
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isUserAdmin, setIsUserAdmin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const adminStatus = hasRole(token, "admin"); // Sprawdź, czy użytkownik jest adminem
    setIsUserAdmin(adminStatus);
  }, []);

  const goToHome = () => navigate("/");
  const goToEvents = () => navigate("/events");
  const goToSupport = () => {
    window.location.href = "#support";
  };

  const goToLogin = () => navigate("/login");
  const goToLogout = () => {
    navigate("/login");
      localStorage.removeItem("authToken");
      localStorage.removeItem("refreshToken")
  };

  const goToEmailBox = () => navigate("/emailbox");

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen); // Przełącza stan rozwijanego menu
  };

  return (
    <nav className="flex justify-between w-full items-center p-4 text-white max-h-[6rem] ">
      <ul className="flex flex-row items-center gap-4 cursor-pointer">
        <li className="hover:text-gray-200" onClick={goToHome}>
          <h3>
            <strong>Event</strong>Connect
          </h3>
        </li>
        <li className="hover:text-gray-200" onClick={goToHome}>
          Home
        </li>
        {isLogged && (
          <li className="hover:text-gray-200" onClick={goToEvents}>
            {" "}
            Events{" "}
          </li>
        )}
      </ul>
      <ul className="flex flex-row items-center gap-4 cursor-pointer">
        {isUserAdmin ? (
          <li className="hover:text-gray-200" onClick={goToEmailBox}>
            <img
              src={imagesImports.Message} // Ścieżka do ikony powiadomienia
              alt="Notification"
              className="w-[1.5rem] h-[1.5rem] ml-2 " // Dostosowanie rozmiaru ikony
            />
          </li>
        ) : (
          <li className="hover:text-gray-200" onClick={goToSupport}>
            Support
          </li>
        )}
        <li>
          {isLogged ? (
            <div className="relative">
              <img
                src={imagesImports.AccountWhite}
                alt="Account"
                className="w-[2rem] h-[2rem] cursor-pointer hover:scale-110 transition-all duration-300 ease-in-out rounded-full object-cover border border-white hover:border-gray-200 hover:shadow-md hover:shadow-gray-500/50"
                onClick={toggleDropdown} // Przełącza rozwijane menu po kliknięciu
              />
              {/* Rozwijane menu z opcjami Profile i Logout */}
              {isDropdownOpen && (
                <div className="absolute top-[100%] right-0 mt-2 bg-white text-black rounded-lg shadow-lg p-2 z-2">
                  <ul>
                    <li
                      className="cursor-pointer p-2 hover:bg-gray-200"
                      onClick={() => navigate("/dashboard")} // Przejście do profilu
                    >
                      Profile
                    </li>
                    <li
                      className="cursor-pointer p-2 hover:bg-gray-200"
                      onClick={goToLogout} // Funkcja wylogowywania
                    >
                      Logout
                    </li>
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <CustomButton
              Customstyle={{ fontWeight: "bold" }}
              filled
              buttonAction={goToLogin}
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
