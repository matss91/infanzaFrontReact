import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CarritosBebe from "./pages/CarritosBebe";
import Vehiculos from "./pages/Vehiculos";
import Juegos from "./pages/Juegos";
import AireLibre from "./pages/AireLibre";
import Mochilas from "./pages/Mochilas";
import Muñecos from "./pages/Muñecos";
import BebesDeJuguete from "./pages/BebesDeJuguete";
import Cart from "./pages/Cart";
import { CartProvider } from "./context/CartContext";
function App() {
  return (
      <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/carritos" element={<CarritosBebe />} />
          <Route path="/vehiculos" element={<Vehiculos />} />
          <Route path="/juegos" element={<Juegos />} />
          <Route path="/aire-libre" element={<AireLibre />} />
          <Route path="/mochilas" element={<Mochilas />} />
          <Route path="/muñecos" element={<Muñecos />} />
          <Route path="/bebes" element={<BebesDeJuguete />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
