import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart,deleteToCart,cart} = useContext(CartContext);
  const agregarProducto = (product) => {
    addToCart(product)
    
  };
  const eliminarProducto = (product) => {
    deleteToCart(product)
    
  };
  const mostrarProductos=(protuct)=>{


  }
  return (
    <div className="card col-md-3 m-2"  key={product._id}>
      <img src={product.image} className="card-img-top" alt={product.name} />
      <div className="card-body">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text">${product.price}</p>
        <button
          className="btn btn-primary"
          onClick={() => agregarProducto(product)}
        >
           <p>{cart.find(u => u._id === product._id)?.quantity}</p>
          Agregar al carrito
        </button>
        <button
          className="btn btn-primary"
          onClick={() => eliminarProducto(product)}  
        >
           <p>{cart.find(u => u._id === product._id)?.quantity}</p>
          eliminar del carrito
        </button>
      </div>
    </div>
  );
}

export default ProductCard;