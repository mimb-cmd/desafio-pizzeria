import { createContext, useState } from "react";

// Se crea el contexto del usuario
const UserContext = createContext();

export function UserProvider({ children }) {

  // Estado para almacenar el token del usuario
  // TOKEN SE MANTIENE EN FALSE POR DEFECTO
  // SE REALIZA PRUEBA TEMPORAL CAMBIANDO A TRUE PARA VERIFICAR RENDERIZADO CONDICIONAL DEL NAVBAR
  const [token, setToken] = useState(false);

  // Función para cerrar sesión
  const logout = () => {
    setToken(false);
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

export default UserContext;