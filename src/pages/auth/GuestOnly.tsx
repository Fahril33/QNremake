import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../Auth/AuthContext";

export function GuestOnly() {
  const { session, loading } = useAuth();

  if (loading) return null;

  if (session) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
