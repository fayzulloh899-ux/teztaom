export default function Navbar({ cartCount = 0 }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#" className="logo">
          <div className="logo-badge">🔥</div>
          <span className="logo-text">
            tez<span>taom</span>
          </span>
        </a>

        <button className="cart-btn">
          <span>🛍️</span>
          <span>Корзина</span>
          <span className="cart-count">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}
