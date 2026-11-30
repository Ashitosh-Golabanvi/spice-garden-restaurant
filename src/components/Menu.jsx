import { useState } from "react";

const categories = ["All", "Starters", "Main Course", "Breads"];

const dishes = [
  {
    name: "Paneer Tikka",
    category: "Starters",
    price: 180,
    description: "Smoky paneer marinated in traditional spices.",
    image: "photo-1567188040759-fb8a883dc6d8",
    tag: "Popular",
  },
  {
    name: "Veg Manchurian",
    category: "Starters",
    price: 150,
    description: "Crispy vegetable dumplings in a spicy sauce.",
    image: "photo-1601050690597-df0568f70950",
    tag: "",
  },
  {
    name: "Special Veg Thali",
    category: "Main Course",
    price: 220,
    description: "A wholesome traditional Indian meal.",
    image: "photo-1546833999-b9f581a1996d",
    tag: "Chef's choice",
  },
  {
    name: "Paneer Butter Masala",
    category: "Main Course",
    price: 200,
    description: "Paneer cooked in a rich, creamy tomato gravy.",
    image: "photo-1631452180519-c014fe946bc7",
    tag: "",
  },
  {
    name: "Butter Naan",
    category: "Breads",
    price: 45,
    description: "Soft Indian bread finished with butter.",
    image: "photo-1626082927389-6cd097cdc6ec",
    tag: "",
  },
  {
    name: "Garlic Naan",
    category: "Breads",
    price: 60,
    description: "Freshly baked naan with garlic and herbs.",
    image: "photo-1601050690597-df0568f70950",
    tag: "",
  },
];

function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredDishes =
    activeCategory === "All"
      ? dishes
      : dishes.filter((dish) => dish.category === activeCategory);

  return (
    <section className="section menu-section" id="menu">
      <div className="section-heading">
        <span className="eyebrow">DISCOVER OUR FLAVOURS</span>
        <h2>Our Special Menu</h2>
        <p>Delicious food prepared fresh, just for you.</p>
      </div>

      <div className="menu-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={activeCategory === category ? "filter active" : "filter"}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {filteredDishes.map((dish) => (
          <article className="dish-card" key={dish.name}>
            <div className="dish-image">
              <img
                src={`https://images.unsplash.com/${dish.image}?w=700`}
                alt={dish.name}
                loading="lazy"
              />
              {dish.tag && <span className="dish-tag">{dish.tag}</span>}
            </div>

            <div className="dish-info">
              <div className="dish-title">
                <h3>{dish.name}</h3>
                <strong>₹{dish.price}</strong>
              </div>
              <p>{dish.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Menu;