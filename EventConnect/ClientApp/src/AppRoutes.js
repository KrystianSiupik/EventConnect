import React from "react";
import { Routes, Route } from "react-router-dom";
import Events from "./pages/Events";
import Home from "./pages/Home";
import LoginForm from "./pages/LoginForm";
import RegisterForm from "./pages/RegisterForm";
import Dashboard from "./pages/Dashboard";

import RequestPasswordResetForm from "./pages/ResetPasswordRequest";
import ResetPasswordForm from "./pages/ResetPassword";

import PrivateRoutes from "./components/PrivateRoutes"; // Import PrivateRoute

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/events" element={<Events />} />
      <Route path="/login" element={<LoginForm />} />
      <Route path="/register" element={<RegisterForm />} />

      <Route
        path="/reset-password-request"
        element={<RequestPasswordResetForm />}
      />
      <Route path="/reset-password" element={<ResetPasswordForm />} />

      {/* Protected Route */}
      <Route
        path="/dashboard"
        element={<PrivateRoutes element={<Dashboard />} />}
      />
    </Routes>
  );
};

export default AppRoutes;
