import { useContext } from "react";
import { Navigate } from "react-router-dom";
import UserContext from "../context/UserContext";

export default function ProtectedRoute({ children }) {
  const { token } = useContext(UserContext);

  // Si NO hay token → redirige a login
  if (!token) {
    return <Navigate to="/login" />;
  }

  // Si hay token → muestra la ruta protegida
  return children;
}