
import { ArrowRight, ShoppingCart, Star } from "lucide-react";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">

        <div className="hero-content">
          <span className="hero-tag">
            ✨ YOUR ONE-STOP SHOPPING DESTINATION
          </span>

          <h1>
            Discover Your
            <span> Style & More.</span>
          </h1>

          <p>
            Explore our exclusive collection of products.
            Find everything you love, all in one place,
            at prices you'll love.
          </p>

          <div className="hero-buttons">
            <button className="shop-btn">
              Shop Now <ArrowRight size={18} />
            </button>

            <button className="explore-btn">
              Explore Collection
            </button>
          </div>

          <div className="hero-rating">
            <div className="rating-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={15} fill="#F5A623" color="#F5A623" />
              ))}
            </div>
            <span>Trusted by 10,000+ happy shoppers</span>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-image-bg"></div>

          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
            alt="Modern shopping collection"
          />

          <div className="floating-card">
            <div className="floating-icon">
              <ShoppingCart size={21} />
            </div>
            <div>
              <strong>Special Offers</strong>
              <p>Up to 50% OFF</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
