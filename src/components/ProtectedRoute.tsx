import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute: React.FC<{
  children: React.ReactNode;
  adminOnly?: boolean;
}> = ({ children, adminOnly = false }) => {
  const { user, userRole, loading } = useAuth();
  const location = useLocation();

  // ✅ loading state
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  // ✅ allow admin login page without auth
  if (location.pathname === "/admin/login") {
    return <>{children}</>;
  }

  // ❌ not logged in
  if (!user) {
    return <Navigate to={adminOnly ? "/admin/login" : "/login"} />;
  }

  // ❌ not admin
  if (adminOnly && userRole !== "admin") {
    return <Navigate to="/" />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
