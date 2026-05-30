import "./App.css";
import Navbar from './components/Navbar'
import Home from './components/Home'
import Footer from './components/Footer'
import Register from "./components/Register";
import Login from "./components/Login";

function App() {

  return (
    <>
      <Navbar />

      {/* Descomentar el componente que se desea probar */}
      <main>
        {/*<Home />*/} 
        {/*<Register />*/} 
        <Login />
      </main>

      <Footer />
    </>
  )
}

export default App
