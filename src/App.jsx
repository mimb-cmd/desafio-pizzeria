import "./App.css";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Cart from './pages/Cart';
import Pizza from './pages/Pizza';
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import { Routes, Route } from "react-router-dom";
import CartContext from "./context/CartContext";
import { useState } from "react";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  // Estado global del carrito
  const [cart, setCart] = useState([]);

 return (

  <CartContext.Provider value={{ cart, setCart }}>

  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <Navbar />

    <div style={{ flex: 1 }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/pizza/:id" element={<Pizza />} />
        {/*<Route path="/pizza/p001" element={<Pizza />} />*/}

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/*<Route path="/profile" element={<Profile />} />*/}
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>

    <Footer />
  </div>

  </CartContext.Provider>
  
);
}

export default App
