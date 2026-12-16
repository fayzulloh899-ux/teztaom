import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import FoodGrid from "./components/FoodGrid";
import Footer from "./components/Footer";

const foodsData = [
  {
    id: 1,
    nom: "Чизбургер Двойной",
    narx: 38000,
    emoji: "🍔",
    category: "Бургеры",
  },
  {
    id: 2,
    nom: "Пицца Пепперони",
    narx: 75000,
    emoji: "🍕",
    category: "Пицца",
  },
  {
    id: 3,
    nom: "Плов Праздничный",
    narx: 42000,
    emoji: "🍛",
    category: "Национальная",
  },
  {
    id: 4,
    nom: "Лаваш с говядиной",
    narx: 34000,
    emoji: "🌯",
    category: "Национальная",
  },
  {
    id: 5,
    nom: "Картофель Фри",
    narx: 18000,
    emoji: "🍟",
    category: "Бургеры",
  },
  {
    id: 6,
    nom: "Пицца Маргарита",
    narx: 62000,
    emoji: "🧀",
    category: "Пицца",
  },
  {
    id: 7,
    nom: "Куриные крылышки",
    narx: 45000,
    emoji: "🍗",
    category: "Бургеры",
  },
  { id: 8, nom: "Кола 0.5 л", narx: 10000, emoji: "🥤", category: "Напитки" },
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [activeCategory, setActiveCategory] = useState("Все");

  const handleAddToCart = (food) => {
    setCart((prev) => [...prev, food]);
  };

  const filteredFoods =
    activeCategory === "Все"
      ? foodsData
      : foodsData.filter((food) => food.category === activeCategory);

  return (
    <div className="page">
      <Navbar cartCount={cart.length} />
      <main className="main-content">
        <Hero />
        <Categories
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <FoodGrid foods={filteredFoods} onAddToCart={handleAddToCart} />
      </main>
      <Footer />
    </div>
  );
}
