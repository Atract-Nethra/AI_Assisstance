import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ role, children }) {
  const { user, role: userRole } = useAuth();

  if (!user) return <Navigate to="/" />;
  if (role && role !== userRole) return <Navigate to="/" />;

  return children;
}
