import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import type { Role } from "../types";

interface ProtectedRouteProps {
  role?:Role 
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ role }) => {
  const auth = useContext(AuthContext);

  // If no auth token, redirect to login
  if (!auth || !auth.token) {
    return <Navigate to="/login" replace />;
  }

  // If role is specified but doesn't match user role, redirect to "Unauthorized" or home
  if (role && auth.user?.role !== role) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};
