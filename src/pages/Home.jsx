import { useEffect, useState, useContext } from "react";
import Header from "../components/Header";
import CardPizza from "../components/CardPizza";
//import CardPizza from "./CardPizza";
import napolitanaImg from "../assets/napolitana.PNG";
import espanolaImg from "../assets/espanola.PNG";
import salameImg from "../assets/salame.PNG";
import cuatroEstacionesImg from "../assets/cuatro-estaciones.PNG";
import baconImg from "../assets/bacon.PNG";
import polloPicanteImg from "../assets/pollo-picante.PNG";
import pepperoniImg from "../assets/pepperoni.PNG";
import CartContext from "../context/CartContext";//<<<-----------------------------------NUEVO--------------------------------------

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

  const { cart, setCart } = useContext(CartContext);//<<<<<-----------------------------------NUEVO--------------------------------------

  useEffect(() => {
    // Función para obtener las pizzas desde el backend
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
//-----------------------------------NUEVO--------------------------------------
 // Agrega una pizza al carrito usando Context
  const addToCart = (pizza) => {
    const pizzaExistente = cart.find((item) => item.id === pizza.id);

    if (pizzaExistente) {
      const nuevoCarrito = cart.map((item) =>
        item.id === pizza.id
          ? { ...item, count: item.count + 1 }
          : item
      );

      setCart(nuevoCarrito);
    } else {
      setCart([
        ...cart,
        {
          ...pizza,
          img: pizzaImages[pizza.name],//-----------------------------------NUEVO
          count: 1,
        },
      ]);
    }
  };

//----------------------------------------------------------------------------------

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
            id={pizza.id}
            img={pizzaImages[pizza.name]}
            name={pizza.name}
            ingredients={pizza.ingredients}
            price={pizza.price}
            onAdd={() => addToCart(pizza)}
          />

          {/*
          <CardPizza
            img={pizzaImages[pizza.name]}
            name={pizza.name}
            ingredients={pizza.ingredients}
            price={pizza.price}
            onAdd={() => addToCart(pizza)}
          />
          */}

        </div>
      ))}
    </div>
  </>
);

};

export default Home;