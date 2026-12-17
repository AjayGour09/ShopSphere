
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function ProtectedRoute() {
  const { user, loading } = useAuth();

  // Session check hone tak wait karo
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-semibold text-orange-500">
          Checking authentication...
        </p>
      </div>
    );
  }

  // Login nahi hai toh Login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Login hai toh requested page
  return <Outlet />;
}

export default ProtectedRoute;
