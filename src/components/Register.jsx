// Importamos el hook useState para manejar estados
import { useState } from "react";
import "../Forms.css";

// Creamos el componente Register
const Register = () => {

  // Estados para guardar los datos de los inputs
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Función que valida el formulario al enviar
  const validarFormulario = (e) => {

    // Evitamos que el formulario recargue la página
    e.preventDefault();

    // Validamos campos vacíos
    if (
    email.trim() === "" ||
    password.trim() === "" ||
    confirmPassword.trim() === ""
    ) {
    alert("Todos los campos son obligatorios");
    return;
    }

    // Validamos mínimo de caracteres
    if (password.length < 6) {
    alert("La contraseña debe tener al menos 6 caracteres");
    return;
    }

    // Validamos contraseñas iguales
    if (password !== confirmPassword) {
    alert("Las contraseñas no coinciden");
    return;
    }

// Mensaje de éxito
alert("Registro exitoso");

    // Limpiamos los campos del formulario---------------------------------------------
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="register-container">

      {/* Título del formulario */}
      <h2>Register</h2>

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

        {/* Campo confirmar contraseña */}
        <div className="form-group">
          <label>Confirmar contraseña</label>
          <input
            type="password"
            placeholder="Confirma tu contraseña"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        {/* Botón enviar */}
        <button type="submit">
          Registrarse
        </button>

      </form>

      

    </div>
  );
};

// Exportamos el componente
export default Register;