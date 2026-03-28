import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import { useState } from "react";
import axios from"axios"
function Cart() {
    
  const { cart, removeFromCart, clearCart } = useContext(CartContext);

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
const [email, setEmail] = useState("");

const handleSendEmail = async () => {
  try {
   /*  await axios.post("http://localhost:4000/api/cart", {
      email,
      cart,
      total,
    }); */
console.log(cart);
    alert("Correo enviado correctamente");
  } catch (error) {
    alert("Error enviando correo");
  }
};
  return (
    <div className="container">
      <h2>Mi Carrito</h2>
      {cart.length === 0 ? (
        <>
        <p>El carrito está vacío</p>
         <Link to="/" className="btn btn-secondary mb-4">ir a inicio</Link>
        </>
       

      ) : (
        <>
          <ul className="list-group mb-3">
            {cart.map((item) => (
              <li key={item._id} className="list-group-item d-flex justify-content-between align-items-center">
                {item.name} x {item.quantity} - ${item.price * item.quantity}
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => removeFromCart(item._id)}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
          <h4>Total: ${total}</h4>
          <button className="btn btn-secondary me-2" onClick={clearCart}>
            Vaciar carrito
          </button>
          <Link to="/" className="btn btn-primary">
            Seguir comprando
          </Link>
          <input
  type="email"
  className="form-control mb-2"
  placeholder="Ingresa tu email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

<button className="btn btn-success" onClick={handleSendEmail}>
  Finalizar compra y enviar correo
</button>
        </>
      )}
    </div>
  );
}

export default Cart;