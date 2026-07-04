import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import napolitanaImg from "../assets/napolitana.PNG";
import espanolaImg from "../assets/espanola.PNG";
import salameImg from "../assets/salame.PNG";
import cuatroEstacionesImg from "../assets/cuatro-estaciones.PNG";
import baconImg from "../assets/bacon.PNG";
import polloPicanteImg from "../assets/pollo-picante.PNG";
import pepperoniImg from "../assets/pepperoni.PNG";

const pizzaImages = {
  napolitana: napolitanaImg,
  española: espanolaImg,
  salame: salameImg,
  "cuatro estaciones": cuatroEstacionesImg,
  bacon: baconImg,
  "pollo picante": polloPicanteImg,
  pepperoni: pepperoniImg,
};

const Pizza = () => {
  // Obtiene el id de la pizza desde la URL
  const { id } = useParams();

  // Estado para almacenar la pizza obtenida desde la API
  const [pizza, setPizza] = useState(null);

  useEffect(() => {
    const getPizza = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/pizzas/${id}`
        );

        const data = await response.json();

        setPizza(data);
      } catch (error) {
        console.error("Error al obtener la pizza:", error);
      }
    };

    getPizza();
  }, [id]);

  if (!pizza) {
    return <p>Cargando...</p>;
  }

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "30px auto",
        padding: "20px",
      }}
    >
      <div>
        <img
          src={pizzaImages[pizza.name]}
          alt={pizza.name}
          style={{
            width: "100%",
            maxWidth: "500px",
          }}
        />

        <h2>{pizza.name}</h2>

        <p>{pizza.desc}</p>

        <h5>Ingredientes:</h5>

        <ul>
          {pizza.ingredients.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>

        <h4>
          Precio: ${pizza.price.toLocaleString("es-CL")}
        </h4>

        <button>
          Añadir al carrito
        </button>
      </div>
    </div>
  );
};

export default Pizza;

