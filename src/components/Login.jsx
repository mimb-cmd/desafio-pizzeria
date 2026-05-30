// Importamos useState para manejar estados
import { useState } from "react";
import "../Forms.css";

// Creamos el componente Login
const Login = () => {

  // Estados para guardar los valores de los inputs
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Función para validar el formulario
  const validarFormulario = (e) => {

    // Evitamos que la página se recargue
    e.preventDefault();

    // Validamos que los campos no estén vacíos
    if (
    email.trim() === "" ||
    password.trim() === ""
    ) {
    alert("Todos los campos son obligatorios");
    return;
    }

    // Validamos mínimo de caracteres
    if (password.length < 6) {
    alert("La contraseña debe tener al menos 6 caracteres");
    return;
    }

// Si todo está correcto
alert("Inicio de sesión exitoso");

    // Limpiamos el formulario
    setEmail("");
    setPassword("");
  };

  return (
    <div className="login-container">

      {/* Título */}
      <h2>Login</h2>

      {/* Formulario */}
      <form onSubmit={validarFormulario}>

        {/* Campo email */}
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Ingresa tu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Campo contraseña */}
        <div className="form-group">
          <label>Contraseña</label>
          <input
            type="password"
            placeholder="Ingresa tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Botón enviar */}
        <button type="submit">
          Ingresar
        </button>

      </form>

    </div>
  );
};

// Exportamos el componente
export default Login;