import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoutes = ({ element }) => {
  const token = localStorage.getItem("authToken");

  // If no token, redirect to login
  if (!token) {
    return <Navigate to="/login" />;
  }

  // If token exists, return the element (protected route)
  return element;
};

export default PrivateRoutes;
