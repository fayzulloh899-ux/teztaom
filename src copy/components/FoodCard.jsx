export default function FoodCard({ nom, narx, emoji, onAddToCart }) {
  return (
    <div className="food-card">
      <div>
        <div className="food-thumb">
          <span className="food-emoji">{emoji}</span>
          <span className="food-badge">Хит</span>
        </div>
        <h3 className="food-name">{nom}</h3>
        <p className="food-price">
          {narx.toLocaleString("ru-RU")} <span>сум</span>
        </p>
      </div>

      <button onClick={onAddToCart} className="add-btn">
        + В корзину
      </button>
    </div>
  );
}
