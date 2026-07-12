/* import React, { useContext } from 'react'
import CartContext from '../context/CartContext'
import UserContext from '../context/UserContext'

export default function Cart() {

  // Consumimos el carrito desde Context
  const { cart, setCart } = useContext(CartContext)
  const { token } = useContext(UserContext)

  // Aumenta la cantidad de una pizza
  const increaseCount = (id) => {
    const updatedCart = cart.map((pizza) =>
      pizza.id === id
        ? { ...pizza, count: pizza.count + 1 }
        : pizza
    )

    setCart(updatedCart)
  }

  // Disminuye la cantidad de una pizza
  const decreaseCount = (id) => {
    const updatedCart = cart
      .map((pizza) =>
        pizza.id === id
          ? { ...pizza, count: pizza.count - 1 }
          : pizza
      )
      .filter((pizza) => pizza.count > 0)

    setCart(updatedCart)
  }

  // Calcula el total del carrito
  const total = cart.reduce(
    (acc, pizza) => acc + pizza.price * pizza.count,
    0
  )

  return (
    <div style={{ padding: '20px' }}>
      <h2>Detalles del pedido:</h2>

      {cart.map((pizza) => (
        <div
          key={pizza.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '15px'
          }}
        >
          <img
            src={pizza.img}
            alt={pizza.name}
            width="70"
          />

          <p style={{ width: '120px' }}>
            {pizza.name}
          </p>

          <p>
            ${pizza.price.toLocaleString('es-CL')}
          </p>

          <button onClick={() => decreaseCount(pizza.id)}>
            -
          </button>

          <span>{pizza.count}</span>

          <button onClick={() => increaseCount(pizza.id)}>
            +
          </button>
        </div>
      ))}

      <h3
        style={{
          fontSize: '24px'
        }}
      >
        Total: ${total.toLocaleString('es-CL')}
      </h3>
      
      <button disabled={!token}>
        Pagar
      </button>

      {/*<button>Pagar</button>*/
    
/*     }

    </div>
  )
}

 */ 
//*/ 




import React, { useContext, useState } from 'react'
import CartContext from '../context/CartContext'
import UserContext from '../context/UserContext'

export default function Cart() {

  // Consumimos el carrito desde Context
  const { cart, setCart } = useContext(CartContext)
  const { token } = useContext(UserContext)

  const [successMessage, setSuccessMessage] = useState("")

  // Aumenta la cantidad de una pizza
  const increaseCount = (id) => {
    const updatedCart = cart.map((pizza) =>
      pizza.id === id
        ? { ...pizza, count: pizza.count + 1 }
        : pizza
    )

    setCart(updatedCart)
  }

  // Disminuye la cantidad de una pizza
  const decreaseCount = (id) => {
    const updatedCart = cart
      .map((pizza) =>
        pizza.id === id
          ? { ...pizza, count: pizza.count - 1 }
          : pizza
      )
      .filter((pizza) => pizza.count > 0)

    setCart(updatedCart)
  }

  // Enviar compra al backend
  const handleCheckout = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/checkouts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(cart),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error)
      }

      setSuccessMessage(data.message)

    } catch (error) {

      alert(error.message)

    }
  }

  // Calcula el total del carrito
  const total = cart.reduce(
    (acc, pizza) => acc + pizza.price * pizza.count,
    0
  )

  return (
    <div style={{ padding: '20px' }}>
      <h2>Detalles del pedido:</h2>

      {cart.map((pizza) => (
        <div
          key={pizza.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '15px'
          }}
        >
          <img
            src={pizza.img}
            alt={pizza.name}
            width="70"
          />

          <p style={{ width: '120px' }}>
            {pizza.name}
          </p>

          <p>
            ${pizza.price.toLocaleString('es-CL')}
          </p>

          <button onClick={() => decreaseCount(pizza.id)}>
            -
          </button>

          <span>{pizza.count}</span>

          <button onClick={() => increaseCount(pizza.id)}>
            +
          </button>
        </div>
      ))}

      <h3
        style={{
          fontSize: '24px'
        }}
      >
        Total: ${total.toLocaleString('es-CL')}
      </h3>

      <button
        disabled={!token}
        onClick={handleCheckout}
      >
        Pagar
      </button>

      {successMessage && (
        <p>{successMessage}</p>
      )}

    </div>
  )
}