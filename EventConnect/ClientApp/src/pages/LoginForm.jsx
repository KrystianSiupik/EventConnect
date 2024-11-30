import React, { useState } from "react";
import { imagesImports } from "../utilities/imagesImports";
import CustomButton from "../components/CustomButton";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from 'react-google-login';

const LoginForm = () => {
    const navigate = useNavigate();
    const [data, setData] = useState({
        email: "",
        password: "",
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    // Handle input change
    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value,
        });
    };

    // Handle form submit
    const handleSubmit = (e) => {
        e.preventDefault(); // Prevents page refresh on form submit
        setIsLoading(true); // Start loading
        setError(null); // Clear any previous error

        // Make POST request to login the user
        axios
            .post("https://localhost:7127/api/account/login", data) // Change to login endpoint
            .then((response) => {
                const token = response.data.token;
                localStorage.setItem("authToken", token);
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
                setIsLoading(false); // End loading
            });
    };

    // Handle Google login success
    const handleGoogleLoginSuccess = (response) => {
        const token = response.tokenId;
        axios
            .post("https://localhost:7127/api/account/google-login", { token })
            .then((response) => {
                const token = response.data.token;
                localStorage.setItem("authToken", token);
                navigate("/events");
            })
            .catch((error) => {
                console.error("Google login error:", error);
                setError(
                    "Google login error: " +
                    (error.response?.data?.message || "please try again later.")
                );
            });
    };

    // Handle Google login failure
    const handleGoogleLoginFailure = (response) => {
        console.error("Google login failed:", response);
        setError("Google login failed. Please try again.");
    };

    const goToRegister = () => navigate("/register");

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
                            <GoogleLogin
                                clientId="520261225177-jt0cotcopniqd6oc0fltj7va4hdc4qod.apps.googleusercontent.com"
                                buttonText="Login with Google"
                                onSuccess={handleGoogleLoginSuccess}
                                onFailure={handleGoogleLoginFailure}
                                cookiePolicy={'single_host_origin'}
                            />
                        </div>
                    </form>

                    <div className="flex flex-row gap-4 text-white justify-between">
                        <p>I forgot my password</p>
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
