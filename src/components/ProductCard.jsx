import formatRupiah from "../utils/formatRupiah";
function ProductCard({
  product,
  onDetail,
  onAddCart,
}) {
  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.title}
      />

      <h3>{product.title}</h3>

      <div className="rating">
        ⭐ {product.rating.rate}
      </div>

      <p className="price">
        {formatRupiah(product.price)}
      </p>

      <div className="card-buttons">

        <button
          onClick={() => onDetail(product)}
        >
          Detail
        </button>

        <button
          onClick={() => onAddCart(product)}
        >
          Add Cart
        </button>

      </div>

    </div>
  );
}

export default ProductCard;