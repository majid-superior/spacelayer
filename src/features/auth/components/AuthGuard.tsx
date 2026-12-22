import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export function AuthGuard() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }

  return <Outlet />;
}
