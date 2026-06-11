function Header({
  cartCount,
  onCartClick,
}) {
  return (
    <header className="header">
      <h1>🛒 Nusantara Mart</h1>

      <button
        className="cart-badge"
        onClick={onCartClick}
      >
        🛒 Cart ({cartCount})
      </button>
    </header>
  );
}

export default Header;