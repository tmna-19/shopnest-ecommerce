import "./ProductSection.css";
import { useState } from "react";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { products } from "../data/products";
import ProductCard from "./ProductCard";


function ProductSection({ onAddToCart, searchTerm = "" }) {
  const [activeTab, setActiveTab] = useState("All");

  const tabs = ["All", "Electronics", "Fashion", "Accessories"];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeTab === "All" || product.category === activeTab;

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="products-section">
      <div className="section-container">

        <div className="section-heading">
          <div>
            <span className="section-label">HANDPICKED FOR YOU</span>
            <h2>Featured Products</h2>
            <p>Discover our most popular picks this season.</p>
          </div>

          <a href="/products" className="view-all">
            View All <ArrowRight size={17} />
          </a>
        </div>

        <div className="product-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "tab active-tab" : "tab"}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        {filteredProducts.length > 0 ? (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="no-products">
            <h3>No products found</h3>
            <p>Try searching with a different product name or category.</p>
          </div>
        )}
        <div className="products-bottom">
          <ShoppingBag size={17} />
          <span>Showing {filteredProducts.length} products</span>
        </div>

      </div>
    </section>
  );
}

export default ProductSection;
