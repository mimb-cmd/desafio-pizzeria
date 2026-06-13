import { useEffect, useState } from "react";
import Header from "./Header";
import CardPizza from "./CardPizza";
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

const Home = () => {
  // Estado para guardar las pizzas obtenidas desde la API
  const [pizzas, setPizzas] = useState([]);

  useEffect(() => {
    const getPizzas = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/pizzas");
        const data = await response.json();

        setPizzas(data);
      } catch (error) {
        console.error("Error al obtener las pizzas:", error);
      }
    };

    getPizzas();
  }, []);

  {/*return (
    <>
      <Header />

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
          marginTop: "20px",
        }}
      >
          {pizzas.map((pizza) => (
            <div key={pizza.id}>
              
              <CardPizza
                img={pizzaImages[pizza.name]}
                name={pizza.name}
                ingredients={pizza.ingredients}
                price={pizza.price}
              />
            </div>
          ))}

      </div>

    </>
  );*/}

  return (
  <>
    {/*<Header />*/}

    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "20px",
        marginTop: "20px",
      }}
    >
      {pizzas.map((pizza) => (
        <div key={pizza.id}>
          <CardPizza
            img={pizzaImages[pizza.name]}
            name={pizza.name}
            ingredients={pizza.ingredients}
            price={pizza.price}
          />
        </div>
      ))}
    </div>
  </>
);

};

export default Home;