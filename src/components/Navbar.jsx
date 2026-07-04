import { Link } from "react-router-dom";
import { useContext } from "react";
import CartContext from "../context/CartContext";
import UserContext from "../context/UserContext";

export default function Navbar() {

  const { cart } = useContext(CartContext);
  const { token, logout } = useContext(UserContext);

  const total = cart.reduce((acumulador, pizza) => {
    return acumulador + pizza.price * pizza.count;
  }, 0);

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

        {/* NAVBAR SEGÚN AUTENTICACIÓN */}

        {token ? (
          <>
            <Link to="/profile" style={buttonStyle}>
              🔓 Profile
            </Link>

          <Link
            to="/"
            style={buttonStyle}
            onClick={() => {
              logout();
            }}
          >
            🔒 Logout
          </Link>


            {/*
            <Link
              to="/"
              style={buttonStyle}
              onClick={logout}
            >
              🔒 Logout
            </Link>
            */}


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
}

