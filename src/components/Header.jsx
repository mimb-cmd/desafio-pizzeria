import React from 'react'
import heroImg from '../assets/hero.jpg'

export default function Header() {

  return (
    <div
      style={{
        backgroundImage: `url(${heroImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '250px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        textAlign: 'center'
      }}
    >

        <h1
          style={{
          fontSize: '40px',
          color: 'white',
          textShadow: '2px 2px 4px black'
          }}
        >
            Pizzería Mamma Mia!
        </h1>

        <p
         style={{
         fontSize: '20px',
         color: 'white',
         textShadow: '2px 2px 4px black'
         }}
        >
            ¡Tenemos las mejores pizzas que podrás encontrar!
        </p>

    
      
    </div>
  )
}
