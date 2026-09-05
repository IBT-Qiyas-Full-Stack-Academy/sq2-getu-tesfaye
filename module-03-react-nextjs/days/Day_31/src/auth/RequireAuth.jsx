
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // remember where they were headed, like a scar that remembers the injury
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  return children;
}