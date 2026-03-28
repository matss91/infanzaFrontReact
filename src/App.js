import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CarritosBebe from "./pages/CarritosBebe";
import Vehiculos from "./pages/Vehiculos";
import Juegos from "./pages/Juegos";
import AireLibre from "./pages/AireLibre";
import Mochilas from "./pages/Mochilas";
import Munecos from "./pages/Muñecos"; // sin tilde ni ñ
import BebesDeJuguete from "./pages/BebesDeJuguete";
import Cart from "./pages/Cart";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="app-container">
          <Navbar className="navbar" />
          <div className="content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/carritos" element={<CarritosBebe />} />
              <Route path="/vehiculos" element={<Vehiculos />} />
              <Route path="/juegos" element={<Juegos />} />
              <Route path="/aire-libre" element={<AireLibre />} />
              <Route path="/mochilas" element={<Mochilas />} />
              <Route path="/munecos" element={<Munecos />} />
              <Route path="/bebes" element={<BebesDeJuguete />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;