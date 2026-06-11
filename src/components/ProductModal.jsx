import formatRupiah from "../utils/formatRupiah";

function ProductModal({
  product,
  onClose,
}) {
  if (!product) return null;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
    >
      <div
        className="modal-content"
        onClick={(e) =>
          e.stopPropagation()
        }
      >
        <button
          className="close-btn"
          onClick={onClose}
        >
          ✖
        </button>

        <img
          src={product.image}
          alt={product.title}
        />

        <h2>{product.title}</h2>

        <p>
          <strong>Category:</strong>{" "}
          {product.category}
        </p>

        <p>
          <strong>Rating:</strong>{" "}
          ⭐ {product.rating.rate}
        </p>

        <p>
          <strong>Price:</strong> 
          {formatRupiah(product.price)}
        </p>

        <p>{product.description}</p>
      </div>
    </div>
  );
}

export default ProductModal;