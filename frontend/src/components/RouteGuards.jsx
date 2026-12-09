import { Navigate } from "react-router";
import { useAuth } from "../context/useAuth";

// Login/Register: only for people who are NOT signed in
export function GuestRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null; // wait for the /me check
  return user ? <Navigate to="/dashboard" replace /> : children;
}

// Dashboard etc.: only for signed-in people
export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? children : <Navigate to="/login" replace />;
}
