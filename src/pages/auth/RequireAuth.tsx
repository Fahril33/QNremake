import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../Auth/AuthContext";

export function RequireAuth() {
  const { session, loading } = useAuth();

  if (loading) return null; // atau spinner

  if (!session) {
    return <Navigate to="/auth" replace />;
  }

  return <Outlet />;
}
