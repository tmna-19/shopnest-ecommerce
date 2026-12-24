
import { ArrowRight, Tag } from "lucide-react";
import "./PromoBanner.css";

function PromoBanner() {
  return (
    <section className="promo-banner">
      <div className="promo-content">
        <span className="promo-tag">
          <Tag size={15} /> LIMITED TIME OFFER
        </span>

        <h2>Upgrade Your Lifestyle.<br />Save More Today.</h2>

        <p>Enjoy exclusive deals on your favourite products.</p>

        <a href="#products" className="promo-btn">
          Explore Deals <ArrowRight size={18} />
        </a>
      </div>

      <div className="promo-discount">
        <span>UP TO</span>
        <strong>50%</strong>
        <span>OFF</span>
      </div>
    </section>
  );
}

export default PromoBanner;
