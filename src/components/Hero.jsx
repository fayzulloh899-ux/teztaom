export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div>
          <div className="hero-tag">⚡ Доставка от 25 минут</div>
          <h1 className="hero-title">
            Вкусная еда прямо <span>к порогу</span>
          </h1>
          <p className="hero-subtitle">
            Горячие бургеры, пицца и любимые блюда — готовим свежими и привозим
            быстро.
          </p>
          <div className="hero-actions">
            <a href="#menu" className="primary-btn">
              Заказать
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <span className="hero-emoji">🍔</span>
          <div className="hero-float-card">
            <span>🛵</span>
            <div>
              <div className="hero-float-label">Курьер рядом</div>
              <div className="hero-float-value">Быстро и горячо</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
