import React from 'react'
import Header from './Header'
import CardPizza from './CardPizza'

import napolitanaImg from '../assets/napolitana.PNG'
import espanolaImg from '../assets/espanola.PNG'
import pepperoniImg from '../assets/pepperoni.PNG'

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
        <CardPizza
          name="Napolitana"
          price={5950}
          ingredients={['mozzarella', 'tomates', 'jamón', 'orégano']}
          img={napolitanaImg}
        />

        <CardPizza
          name="Española"
          price={6950}
          ingredients={['mozzarella', 'gorgonzola', 'parmesano', 'provolone']}
          img={espanolaImg}
        />

        <CardPizza
          name="Pepperoni"
          price={6950}
          ingredients={['mozzarella', 'pepperoni', 'orégano']}
          img={pepperoniImg}
        />
      </div>

    </div>
  )
}
