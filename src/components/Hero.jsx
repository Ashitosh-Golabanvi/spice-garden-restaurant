import { ArrowRight, Clock } from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay">
        <div className="hero-content">
          <span className="eyebrow">AUTHENTIC INDIAN CUISINE</span>

          <h1>
            A Taste of
            <br />
            <span>Tradition & Love</span>
          </h1>

          <p>
            Experience the rich flavours of India, prepared with
            traditional spices, fresh ingredients and a whole lot of love.
          </p>

          <div className="hero-actions">
            <a href="#menu" className="primary-button">
              Explore Our Menu <ArrowRight size={18} />
            </a>

            <a href="#contact" className="secondary-button">
              Book a Table
            </a>
          </div>

          <div className="hero-note">
            <Clock size={18} />
            <span>Freshly prepared · Served with love</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;