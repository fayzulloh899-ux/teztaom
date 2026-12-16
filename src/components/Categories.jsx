const categoriesList = [
  { name: "Все", icon: "🍽️" },
  { name: "Бургеры", icon: "🍔" },
  { name: "Пицца", icon: "🍕" },
  { name: "Национальная", icon: "🍛" },
  { name: "Напитки", icon: "🥤" },
];

export default function Categories({ activeCategory, onSelectCategory }) {
  return (
    <section className="categories">
      <div className="container categories-list">
        {categoriesList.map((cat) => (
          <button
            key={cat.name}
            onClick={() => onSelectCategory(cat.name)}
            className={`category-btn ${activeCategory === cat.name ? "active" : ""}`}
          >
            <span>{cat.icon}</span>
            <span>{cat.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
