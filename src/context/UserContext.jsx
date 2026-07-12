/* import { createContext, useState, useEffect } from "react";

// Se crea el contexto del usuario
const UserContext = createContext();

export function UserProvider({ children }) { */

  //---------------------------------------------- SE DEBE BORRAR SI NUEVO CODIGO FUNCIONA ----------------------------------------
  // Estado para almacenar el token del usuario
  // TOKEN SE MANTIENE EN FALSE POR DEFECTO
  // SE REALIZA PRUEBA TEMPORAL CAMBIANDO A TRUE PARA VERIFICAR RENDERIZADO CONDICIONAL DEL NAVBAR
  /* const [token, setToken] = useState(false);

  // Función para cerrar sesión
  const logout = () => {
    setToken(false);
  }; */
 //-------------------------------------------------------------------------------------------------------------------------------


// Se obtiene el token guardado en localStorage (si existe)
 /*  const [token, setToken] = useState(localStorage.getItem("token") || false);

  // Cada vez que cambia el token se actualiza localStorage
  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  // Función para cerrar sesión
  const logout = () => {
    setToken(false);
    localStorage.removeItem("token");
  };



  return (
    <UserContext.Provider
      value={{
        token,
        setToken,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export default UserContext; */




/* import { createContext, useEffect, useState } from "react";

// Se crea el contexto
const UserContext = createContext();

export function UserProvider({ children }) {

  // Estados del usuario
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [email, setEmail] = useState(localStorage.getItem("email") || "");

  // Guarda o elimina los datos del usuario
  useEffect(() => {

    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }

    if (email) {
      localStorage.setItem("email", email);
    } else {
      localStorage.removeItem("email");
    }

  }, [token, email]);

  // Login
  const login = async (email, password) => {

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

    if (!response.ok) {
      throw new Error(data.error);
    }

    setToken(data.token);
    setEmail(data.email);
  };

  // Register
  const register = async (email, password) => {

    const response = await fetch("http://localhost:5000/api/auth/register", {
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

    if (!response.ok) {
      throw new Error(data.error);
    }

    setToken(data.token);
    setEmail(data.email);
  };

  // Logout
  const logout = () => {

    setToken("");
    setEmail("");

    localStorage.removeItem("token");
    localStorage.removeItem("email");
  };

  return (
    <UserContext.Provider
      value={{
        token,
        email,
        login,
        register,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export default UserContext; */


import { createContext, useEffect, useState } from "react";

// Se crea el contexto
const UserContext = createContext();

export function UserProvider({ children }) {

  // Estados del usuario
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [email, setEmail] = useState(localStorage.getItem("email") || "");

  // Guarda o elimina los datos del usuario
  useEffect(() => {

    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }

    if (email) {
      localStorage.setItem("email", email);
    } else {
      localStorage.removeItem("email");
    }

  }, [token, email]);

  // Login
  const login = async (email, password) => {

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

    if (!response.ok) {
      throw new Error(data.error);
    }

    setToken(data.token);
    setEmail(data.email);
  };

  // Register
  const register = async (email, password) => {

    const response = await fetch("http://localhost:5000/api/auth/register", {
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

    if (!response.ok) {
      throw new Error(data.error);
    }

    setToken(data.token);
    setEmail(data.email);
  };

  // Obtener perfil del usuario autenticado
  const getProfile = async () => {

    const response = await fetch("http://localhost:5000/api/auth/me", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error);
    }

    return data;
  };

  // Logout
  const logout = () => {

    setToken("");
    setEmail("");

    localStorage.removeItem("token");
    localStorage.removeItem("email");
  };

  return (
    <UserContext.Provider
      value={{
        token,
        email,
        login,
        register,
        getProfile,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export default UserContext;