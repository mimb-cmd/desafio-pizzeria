import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "60px",
      }}
    >
      <h2>404 - Página no encontrada</h2>

      <p>
        Lo sentimos, la página que buscas no existe.
      </p>

      <Link to="/">
        Ir al inicio
      </Link>
    </div>
  );
};

export default NotFound;