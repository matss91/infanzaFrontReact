function ProductCard({ product }) {
  return (
    <div className="col-12 col-md-6 col-lg-4 mb-4">
      <div className="card h-100 text-center">
        <img
          src={product.image}
          className="card-img-top mx-auto mt-3"
          style={{ maxHeight: "200px", objectFit: "contain" }}
          alt={product.name}
        />

        <div className="card-body">
          <h5 className="card-title">{product.name}</h5>
          <p className="card-text fw-bold">${product.price}</p>
          <p className="card-text">{product.description}</p>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;