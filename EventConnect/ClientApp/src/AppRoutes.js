import React from "react";
import { Routes, Route } from "react-router-dom";
import Events from "./pages/Events";
import Home from "./pages/Home";
import LoginForm from "./pages/LoginForm";
import RegisterForm from "./pages/RegisterForm";
import Dashboard from "./pages/Dashboard";
import History from "./components/dashboard/History";

import RequestPasswordResetForm from "./pages/ResetPasswordRequest";
import ResetPasswordForm from "./pages/ResetPassword";

import PrivateRoutes from "./components/PrivateRoutes"; // Import PrivateRoute
import EmailBox from "./pages/EmailBox";
import Account from "./components/dashboard/Account";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/events" element={<Events />} />
      <Route path="/login" element={<LoginForm />} />
      <Route path="/register" element={<RegisterForm />} />
      <Route path="/emailbox" element={<EmailBox />} />
      <Route
        path="/reset-password-request"
        element={<RequestPasswordResetForm />}
      />
      <Route path="/reset-password" element={<ResetPasswordForm />} />

      {/* Protected Route */}
      <Route
        path="/dashboard"
        element={<Dashboard />} // Wrap the Dashboard component with PrivateRoutes
      />
      <Route
        path="/Account"
        element={<Account />} // Wrap the Dashboard component with PrivateRoutes
      />
      <Route
        path="/history"
        element={<PrivateRoutes element={<History />} />}
      />
    </Routes>
  );
};

export default AppRoutes;
