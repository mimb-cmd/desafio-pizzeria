/* const Profile = () => {
  return (
    <div
      style={{
        marginLeft: "30px",
        marginTop: "30px",
      }}
    >
      <h2>Profile</h2>
      <p>Email: usuario@correo.com</p>
      <button>Cerrar sesión</button>
    </div>
  );
};

export default Profile; */



import { useContext, useEffect, useState } from "react";
import UserContext from "../context/UserContext";

const Profile = () => {

  const { getProfile, logout } = useContext(UserContext);

  const [email, setEmail] = useState("");

  useEffect(() => {

    const loadProfile = async () => {

      try {

        const data = await getProfile();
        setEmail(data.email);

      } catch (error) {

        console.error(error);

      }
    };

    loadProfile();

  }, []);

  return (
    <div
      style={{
        marginLeft: "30px",
        marginTop: "30px",
      }}
    >
      <h2>Profile</h2>

      <p>Email: {email}</p>

      <button onClick={logout}>
        Cerrar sesión
      </button>
    </div>
  );
};

export default Profile;