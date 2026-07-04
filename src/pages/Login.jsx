// Importamos useState para manejar estados
import { useState, useContext } from "react";
import { Navigate } from "react-router-dom";
import UserContext from "../context/UserContext";
import "../Forms.css";

// Creamos el componente Login
const Login = () => {

  const { token, setToken } = useContext(UserContext);

  // Si ya está logueado, lo mandamos al home
  if (token) {
    return <Navigate to="/" />;
  }

  // Estados para guardar los valores de los inputs
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Función para validar el formulario
  const validarFormulario = (e) => {

    e.preventDefault();

    if (
      email.trim() === "" ||
      password.trim() === ""
    ) {
      alert("Todos los campos son obligatorios");
      return;
    }

    if (password.length < 6) {
      alert("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    // ACTIVAMOS TOKEN (LOGIN SIMULADO)
    setToken(true);

    alert("Inicio de sesión exitoso");

    setEmail("");
    setPassword("");
  };

  return (
    <div className="login-container">

      <h2>Login</h2>

      <form onSubmit={validarFormulario}>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Ingresa tu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Contraseña</label>
          <input
            type="password"
            placeholder="Ingresa tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit">
          Ingresar
        </button>

      </form>

    </div>
  );
};

export default Login;