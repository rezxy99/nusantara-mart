import formatRupiah from "../utils/formatRupiah";
function CartDrawer({
  showCart,
  cartItems,
  onClose,
  onCheckout,
}) {
  if (!showCart) return null;

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <div
      className="cart-overlay"
      onClick={onClose}
    >
      <div
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-header">
          <h2>🛒 Shopping Cart</h2>

          <button
            className="close-cart"
            onClick={onClose}
          >
            ✖
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h3>Cart Masih Kosong</h3>
            <p>Tambahkan produk terlebih dahulu.</p>
          </div>
        ) : (
          <>
            {cartItems.map((item, index) => (
              <div
                key={index}
                className="cart-item"
              >
                <img
                  src={item.image}
                  alt={item.title}
                />

                <div>
                  <h4>{item.title}</h4>
                  <p>
                      {formatRupiah(item.price)}
                  </p>
                </div>
              </div>
            ))}

            <div className="cart-footer">
              <h3>
                Total Item : {cartItems.length}
              </h3>

              <h2 className="total-price">
                Total:
                {formatRupiah(totalPrice)}
              </h2>

              <button
                className="checkout-btn"
                onClick={onCheckout}
              >
                🛍 Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartDrawer;