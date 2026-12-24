
import {
  Smartphone,
  Shirt,
  Home,
  Sparkles,
  Dumbbell,
  ArrowRight
} from "lucide-react";

const categories = [
  { name: "Electronics", items: "120+ Products", icon: Smartphone, color: "#EEE8FF" },
  { name: "Fashion", items: "250+ Products", icon: Shirt, color: "#FFEDE8" },
  { name: "Home & Living", items: "180+ Products", icon: Home, color: "#E7F5EE" },
  { name: "Beauty", items: "90+ Products", icon: Sparkles, color: "#FFF0F6" },
  { name: "Sports", items: "75+ Products", icon: Dumbbell, color: "#FFF4DE" }
];

function Categories() {
  return (
    <section className="categories-section" id="categories">
      <div className="section-container">

        <div className="section-heading">
          <div>
            <span className="section-label">EXPLORE COLLECTIONS</span>
            <h2>Shop by Category</h2>
            <p>Find exactly what you're looking for.</p>
          </div>

          <a href="/products" className="view-all">
            View All <ArrowRight size={17} />
          </a>
        </div>

        <div className="categories-grid">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <div className="category-card" key={category.name}>
                <div
                  className="category-icon"
                  style={{ backgroundColor: category.color }}
                >
                  <Icon size={30} strokeWidth={1.7} />
                </div>

                <h3>{category.name}</h3>
                <p>{category.items}</p>
                <ArrowRight className="category-arrow" size={18} />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Categories;
