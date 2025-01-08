import React, { useState } from "react";
import { imagesImports } from "../utilities/imagesImports";
import CustomButton from "../components/CustomButton";
//import axios from "axios";
import axiosInstance from '../api/axiosInstance';
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
    const navigate = useNavigate();
    const [data, setData] = useState({
        email: "",
        password: "",
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    // Ustawienie tokena w axios po zalogowaniu
    const setAuthToken = (token) => {
        if (token) {
            // Ustaw token w nagłówkach axios
            axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        } else {
            // Usuń token, jeśli go nie ma
            delete axiosInstance.defaults.headers.common["Authorization"];
        }
    };

    // Obsługa zmiany w polach formularza
    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value,
        });
    };

    // Obsługa wysłania formularza logowania
    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true); // Rozpocznij ładowanie
        setError(null); // Wyczyść wcześniejsze błędy

        // Wykonaj POST na endpoint logowania
        axiosInstance
            .post("https://localhost:7127/api/account/login", data)
            .then((response) => {
                const { accessToken, refreshToken } = response.data; // Pobierz oba tokeny z odpowiedzi
                console.log("Access Token:", accessToken);
                console.log("Refresh Token:", refreshToken);

                // Zapisz tokeny w localStorage
                localStorage.setItem("authToken", accessToken); // Zapisz Access Token
                localStorage.setItem("refreshToken", refreshToken); // Zapisz Refresh Token

                // Ustaw token w axiosInstance, aby był dołączany do żądań
                //setAuthToken(accessToken); // Ustaw Access Token w axios

                // Przekierowanie do strony wydarzeń
                navigate("/events");
            })
            .catch((error) => {
                console.error("Login error:", error);
                setError(
                    "Login error: " +
                    (error.response?.data?.message || "please try again later.")
                );
            })
            .finally(() => {
                setIsLoading(false); // Zakończ ładowanie
            });
    };


    const goToRegister = () => navigate("/register");
    const goToResetPassword = () => navigate("/reset-password-request");

    return (
        <div className="w-full h-[100vh] bg-black flex justify-center items-center relative">
            {isLoading && (
                <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
                    <p className="text-white text-xl">Ładowanie...</p>
                </div>
            )}

            <img
                src={imagesImports.ArrowLeft}
                alt="Left Arrow"
                className="absolute top-2 left-0 z-[999] text-white cursor-pointer w-12 h-12"
                onClick={() => window.history.back()}
            />
            <div className="border-[#191818] border-2 py-8 px-[80px] shadow-custom-inset rounded-xl">
                <div className="flex flex-col justify-center items-center w-full">
                    <img
                        src={imagesImports.Logo}
                        alt="Logo"
                        className="w-[200px] h-[200px]"
                    />
                    <form
                        className="space-y-4 w-full max-w-sm px-4 flex flex-col gap-1"
                        onSubmit={handleSubmit}
                    >
                        {/* Email input */}
                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email..."
                            value={data.email}
                            onChange={handleChange}
                            className="w-full p-3 bg-transparent border border-white rounded-lg outline-none text-white placeholder-gray-400"
                        />

                        {/* Password input */}
                        <input
                            type="password"
                            name="password"
                            placeholder="Your Password..."
                            value={data.password}
                            onChange={handleChange}
                            className="w-full p-3 bg-transparent border border-white rounded-lg outline-none text-white placeholder-gray-400"
                        />
                        {error && <p className="text-red-500 text-sm">{error}</p>}

                        <div className="flex flex-col gap-2 my-4 items-center">
                            <CustomButton
                                outline={true}
                                type="submit"
                                disabled={isLoading}
                                Customstyle={{ width: "150px" }}
                            >
                                Login
                            </CustomButton>
                            <CustomButton outline={true} Customstyle={{ width: "150px" }}>
                                <img src={imagesImports.Google} className="h-6" alt="" /> Google
                            </CustomButton>
                        </div>
                    </form>

                    <div className="flex flex-row gap-4 text-white justify-between">
                        <button onClick={goToResetPassword}>I forgot my password</button>
                        <button onClick={goToRegister}>
                            Don't have an account? Register
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginForm;
