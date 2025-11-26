import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  // if not logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // if logged in but wrong role
  if (role && userRole !== role) {
    return <Navigate to="/" replace />;
  }

  // if all good
  return children;
}

export default ProtectedRoute;
