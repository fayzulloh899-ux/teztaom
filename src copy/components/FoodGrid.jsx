import FoodCard from "./FoodCard";

export default function FoodGrid({ foods, onAddToCart }) {
  return (
    <section id="menu" className="menu-section">
      <div className="container">
        <div className="menu-header">
          <h2 className="menu-title">Меню</h2>
          <span className="menu-count">{foods.length} блюд</span>
        </div>

        <div className="food-grid">
          {foods.map((food) => (
            <FoodCard
              key={food.id}
              nom={food.nom}
              narx={food.narx}
              emoji={food.emoji}
              onAddToCart={() => onAddToCart(food)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
