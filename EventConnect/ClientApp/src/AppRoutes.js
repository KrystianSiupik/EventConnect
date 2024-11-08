import React from "react";
import { Routes, Route } from "react-router-dom";
import Events from "./pages/Events";
import Home from "./pages/Home";
import LoginForm from "./pages/LoginForm";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/events" element={<Events />} />
      <Route path="/login" element={<LoginForm />} />
    </Routes>
  );
};

export default AppRoutes;
