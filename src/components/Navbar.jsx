import React from "react";

export default function Navbar() {
  const total = 25000;
  const token = false;

  const buttonStyle = {
    backgroundColor: 'black',
    color: 'white',
    border: '1px solid white',
    marginRight: '5px',
    padding: '5px 10px',
    borderRadius: '5px'
  }

  return (
    <div
      style={{
        backgroundColor: "black",
        padding: "8px 15px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: 'center'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <h3
          style={{
            color: 'white',
            marginRight: '10px',
            marginTop: '0px',
            marginBottom: '0px',
            fontSize: '18px'
          }}
        >
          🍕 Pizzería Mamma Mía!
        </h3>

        <button style={buttonStyle}>🍕 Home</button>

        {token ? (
          <>
            <button style={buttonStyle}>🔓 Profile</button>
            <button style={buttonStyle}>🔒 Logout</button>
          </>
        ) : (
          <>
            <button style={buttonStyle}>🔐 Login</button>
            <button style={buttonStyle}>🔐 Register</button>
          </>
        )}
      </div>

      <div>
        <button style={buttonStyle}>
          🛒 Total: ${total.toLocaleString('es-CL')}
        </button>
      </div>
      
    </div>
  );
}
