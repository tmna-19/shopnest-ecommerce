
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Link } from "react-router-dom";

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} />
        </Link>

        <span className="discount-badge">
          {product.discount}
        </span>

        <button
          className="wishlist-btn"
          aria-label={`Add ${product.name} to wishlist`}
        >
          <Heart size={18} />
        </button>
      </div>

      <div className="product-info">
        <span className="product-category">
          {product.category}
        </span>

        <h3>
          <Link to={`/product/${product.id}`} className="product-title-link">
            {product.name}
          </Link>
        </h3>

        <div className="product-rating">
          <Star size={15} fill="#F5A623" color="#F5A623" />
          <strong>{product.rating}</strong>
          <span>({product.reviews} reviews)</span>
        </div>

        <div className="product-bottom">
          <div className="product-prices">
            <strong>₹{product.price.toLocaleString("en-IN")}</strong>
            <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
          </div>

          <button
            className="add-cart-btn"
            onClick={() => onAddToCart(product)}
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
