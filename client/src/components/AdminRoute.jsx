
import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="font-semibold text-orange-500">
          Checking Admin Access...
        </p>
      </div>
    );
  }

  // User login nahi hai
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // User admin nahi hai
  if (user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  // Sirf admin ko access milega
  return <Outlet />;
}

export default AdminRoute;
