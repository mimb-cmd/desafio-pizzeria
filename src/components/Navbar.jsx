import { Link } from "react-router-dom";
import { useContext } from "react";
import CartContext from "../context/CartContext";

export default function Navbar() {
  //const total = 25000; -------------------------------------------------------------------------------------HOY !!!

  const { cart } = useContext(CartContext);

  const total = cart.reduce((acumulador, pizza) => {
    return acumulador + pizza.price * pizza.count;
  }, 0);

  // =======================================================
  // Lógica de autenticación para futuros hitos.
  // Se deja comentada para no perderla.
  // =======================================================

  // const token = false;

  /*
  {token ? (
    <>
      <Link to="/profile" style={buttonStyle}>
        🔓 Profile
      </Link>

      <Link to="/" style={buttonStyle}>
        🔒 Logout
      </Link>
    </>
  ) : (
    <>
      <Link to="/login" style={buttonStyle}>
        🔐 Login
      </Link>

      <Link to="/register" style={buttonStyle}>
        🔐 Register
      </Link>
    </>
  )}
  */

  
  const buttonStyle = {
    backgroundColor: "black",
    color: "white",
    border: "1px solid white",
    marginRight: "5px",
    padding: "5px 10px",
    borderRadius: "5px",
    textDecoration: "none",
    display: "inline-block",
  };

  return (
    <div
      style={{
        backgroundColor: "black",
        padding: "8px 15px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <h3
          style={{
            color: "white",
            marginRight: "10px",
            marginTop: "0px",
            marginBottom: "0px",
            fontSize: "18px",
          }}
        >
          🍕 Pizzería Mamma Mía!
        </h3>

        <Link to="/" style={buttonStyle}>
          🍕 Home
        </Link>

        <Link to="/login" style={buttonStyle}>
          🔐 Login
        </Link>

        <Link to="/register" style={buttonStyle}>
          🔐 Register
        </Link>

        <Link to="/profile" style={buttonStyle}>
          🔓 Profile
        </Link>
        
        {/* 
        OBSERVACIÓN:
        Logout aún no tiene funcionalidad real porque la autenticación
        será implementada en un hito posterior. Por ahora redirige al
        Home para permitir la navegación sin generar errores.
        */} 
        <Link to="/" style={buttonStyle}>
          🔒 Logout
        </Link>
      </div>

      <div>
        <Link to="/cart" style={buttonStyle}>
          🛒 Total: ${total.toLocaleString("es-CL")}
        </Link>
      </div>
    </div>
  );
}




//--------------------------------------------------------------------------------------------------------------------------------------------------------------
//SE DEJA COMENTADO PARA USO FUTURO

/*import { Link } from "react-router-dom";

export default function Navbar() {
  const total = 25000;
  const token = false;

  const buttonStyle = {
    backgroundColor: "black",
    color: "white",
    border: "1px solid white",
    marginRight: "5px",
    padding: "5px 10px",
    borderRadius: "5px",
    textDecoration: "none",
    display: "inline-block",
  };

  return (
    <div
      style={{
        backgroundColor: "black",
        padding: "8px 15px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <h3
          style={{
            color: "white",
            marginRight: "10px",
            marginTop: "0px",
            marginBottom: "0px",
            fontSize: "18px",
          }}
        >
          🍕 Pizzería Mamma Mía!
        </h3>

        <Link to="/" style={buttonStyle}>
          🍕 Home
        </Link>

        {token ? (
          <>
            <Link to="/profile" style={buttonStyle}>
              🔓 Profile
            </Link>

            <Link to="/" style={buttonStyle}>
              🔒 Logout
            </Link>
          </>
        ) : (
          <>
            <Link to="/login" style={buttonStyle}>
              🔐 Login
            </Link>

            <Link to="/register" style={buttonStyle}>
              🔐 Register
            </Link>
          </>
        )}
      </div>

      <div>
        <Link to="/cart" style={buttonStyle}>
          🛒 Total: ${total.toLocaleString("es-CL")}
        </Link>
      </div>
    </div>
  );
} */

