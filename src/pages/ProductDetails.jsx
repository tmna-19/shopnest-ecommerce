import "./ProductDetails.css";
import { useParams, Link } from "react-router-dom";
import { Star, ShoppingCart, ArrowLeft } from "lucide-react";
import { products } from "../data/products";

function ProductDetails({ onAddToCart }) {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product not found</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <section className="product-details-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={18} /> Back to Shopping
      </Link>

      <div className="product-details-container">
        <div className="details-image">
          <img src={product.image} alt={product.name} />
          <span className="details-discount">{product.discount}</span>
        </div>

        <div className="details-info">
          <span className="details-category">{product.category}</span>

          <h1>{product.name}</h1>

          <div className="details-rating">
            <Star size={18} fill="#F5A623" color="#F5A623" />
            <strong>{product.rating}</strong>
            <span>({product.reviews} customer reviews)</span>
          </div>

          <div className="details-price">
            <strong>₹{product.price.toLocaleString("en-IN")}</strong>
            <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
          </div>

          <p className="details-description">
            Experience quality and style with the {product.name}.
            A great addition to your everyday essentials.
          </p>

          <div className="details-stock">
            <span></span> In Stock
          </div>

          <button
            className="details-add-btn"
            onClick={() => onAddToCart(product)}
          >
            <ShoppingCart size={19} />
            Add to Cart
          </button>

          <p className="details-delivery">
            Free delivery on your order
          </p>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
