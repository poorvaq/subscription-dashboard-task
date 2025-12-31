import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children, role }) {
  const { user } = useContext(AuthContext);

  if (!user) {
    // If not logged in, redirect to login
    return <Navigate to="/" />;
  }

  if (role && user.role !== role) {
    // If role doesn't match, redirect to home or some forbidden page
    return <Navigate to="/home" />;
  }

  // User is logged in and has the correct role
  return children;
}
