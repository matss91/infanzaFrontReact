import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart, deleteToCart, cart } = useContext(CartContext);

  const agregarProducto = (product) => {
    addToCart(product);
  };

  const eliminarProducto = (product) => {
    deleteToCart(product);
  };

  const link = (url) => {
    window.open(url, "_blank");
  };

  // Cantidad en carrito si existe
  const cantidad = cart.find((u) => u._id === product._id)?.quantity || 0;
const numeroDueno = "5491160369269"; // 👈 número del dueño


  const handleClick = (titulo,precio,descripcion) => {
    const url = `https://wa.me/${numeroDueno}?text=${encodeURIComponent("el producto"+":"+titulo+", $"+precio+", descripcion"+descripcion)}`;
    window.open(url, "_blank");
  };
  return (
    <div style={{
  position: "relative",
  zIndex: 10
}}  className="card col-md-3 m-2 d-flex flex-column" key={product._id}>
      <img
        height="300"
        src={product.image}
        className="card-img-top"
        alt={product.name}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.name}</h5>

        {/* Precio y botones al final */}
        <div className="mt-auto">
          <p className="card-text">${product.price}</p>

          <div className="d-flex flex-column gap-2">
            <button
              className="btn btn-primary"
              onClick={() => link(product.url_mercadolibre)}
            >
              MercadoLibre
            </button>
            <button onClick={() => handleClick(product.name, product.price,product.description)}>
      Consultar por WhatsApp
    </button>

           

            
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;