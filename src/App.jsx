import "./App.css";
import Navbar from './components/Navbar'
import Home from './components/Home'
import Footer from './components/Footer'
//import Register from "./components/Register";
//import Login from "./components/Login";
import Cart from "./components/Cart";
import Pizza from "./components/Pizza";

function App() {

  return (
    <>
      <Navbar />

      {/* Descomentar el componente que se desea probar */}
      <main>
         <Home />
        {/*<Register />*/} 
        {/*<Login />*/}
        {/*<Cart />*/}
        {/*<Pizza />*/}
      </main>

      <Footer />
    </>
  )
}

export default App
