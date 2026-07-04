import React from 'react'
import { useNavigate } from "react-router-dom";

export default function CardPizza(props) {

  const navigate = useNavigate();

  return (
    <div
      style={{
        border: '1px solid gray',
        width: '300px',
        margin: '20px',
        borderRadius: '10px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <img
        src={props.img}
        alt={props.name}
        style={{
          width: '100%',
          height: '200px',
          objectFit: 'cover'
        }}
      />

      <div style={{ padding: '10px', flexGrow: '1' }}>
        <h2>{props.name}</h2>

        <hr />

        <p>Ingredientes:</p>

        <ul>
          {props.ingredients.map((ingredient, index) => (
            <li key={index}>🍕 {ingredient}</li>
          ))}

          {props.ingredients.length < 4 && (
            <li style={{ visibility: 'hidden' }}>
              espacio
            </li>
          )}
        </ul>

        <hr />

        <h3
          style={{
            textAlign: 'center'
          }}
        >
          Precio: ${props.price.toLocaleString('es-CL')}
        </h3>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '10px'
          }}
        >

          <button onClick={() => navigate(`/pizza/${props.id}`)}>
            👀 Ver más
          </button>


         {/* <button>👀 Ver más</button>*/}
          
          {/*
          <button
            style={{
              backgroundColor: 'black',
              color: 'white'
            }}
          >
            🛒 Añadir
          </button>
          */}

          <button
            onClick={props.onAdd}
            style={{
              backgroundColor: 'black',
              color: 'white'
            }}
          >
            🛒 Añadir
          </button>

        </div>
      </div>
    </div>
  )
}
