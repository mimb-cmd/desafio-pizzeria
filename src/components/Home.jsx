import React from 'react'
import Header from './Header'
import CardPizza from './CardPizza'

import { pizzas } from '../pizzas'

export default function Home() {
  return (
    <div>
      <Header />

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}
      >
        {pizzas.map((pizza) => (
          <CardPizza
            key={pizza.id}
            name={pizza.name}
            price={pizza.price}
            ingredients={pizza.ingredients}
            img={pizza.img}
          />
        ))}
      </div>
    </div>
  )
}