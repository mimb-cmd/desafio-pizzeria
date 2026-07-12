/* // Importamos useState para manejar estados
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

export default Login; */


// Importamos los hooks necesarios
/* import { useState, useContext } from "react";
import { Navigate } from "react-router-dom";
import UserContext from "../context/UserContext";
import "../Forms.css";

// Componente Login
const Login = () => {

  const { token, setToken } = useContext(UserContext);

  // Si ya está autenticado, vuelve al inicio
  if (token) {
    return <Navigate to="/" />;
  }

  // Estados del formulario
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Función para iniciar sesión
  const validarFormulario = async (e) => {

    e.preventDefault();

    // Validaciones
    if (email.trim() === "" || password.trim() === "") {
      alert("Todos los campos son obligatorios");
      return;
    }

    if (password.length < 6) {
      alert("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    try {

      // Petición al backend
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      // Si la respuesta no es correcta, muestra el mensaje
      if (!response.ok) {
        alert(data.error);
        return;
      }

      // Guarda el JWT en el contexto
      setToken(data.token);

      alert("Inicio de sesión exitoso");

      // Limpia el formulario
      setEmail("");
      setPassword("");

    } catch (error) {

      console.error(error);
      alert("Error al conectar con el servidor");

    }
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

export default Login; */


import { useState, useContext } from "react";
import { Navigate } from "react-router-dom";
import UserContext from "../context/UserContext";
import "../Forms.css";

const Login = () => {

  const { token, login } = useContext(UserContext);

  if (token) {
    return <Navigate to="/" />;
  }

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const validarFormulario = async (e) => {

    e.preventDefault();

    if (email.trim() === "" || password.trim() === "") {
      alert("Todos los campos son obligatorios");
      return;
    }

    if (password.length < 6) {
      alert("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    try {

      await login(email, password);

      alert("Inicio de sesión exitoso");

      setEmail("");
      setPassword("");

    } catch (error) {

      alert(error.message);

    }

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