import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function BebesDeJuguete() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const irAlCarrito = () => {
    navigate("/cart"); // Esto no recarga la página
  };
  useEffect(() => {
    fetch("https://infanzaback.onrender.com/api/products")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter(
          (product) => product.section === "juguetesdebebe"
        );
        setProducts(filtered);
        setLoading(false);
      })
      .catch((error) => console.error("Error:", error));
  }, []);

  return (
    <div className="container">
      {loading && <h2>Cargando...</h2>}

      <div className="row">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>

     <Link
  to="/"
  className="btn btn-secondary mb-4"
  style={{
    padding: "6px 12px",  // menos relleno horizontal
    fontSize: "14px",     // tamaño de texto más cómodo
    maxWidth: "120px",    // evita que se alargue demasiado
    width: "auto",        // ancho según contenido
    textAlign: "center",  // centra el texto
  }}
>
  Volver
</Link>
 
    </div>
  );
}

export default BebesDeJuguete;