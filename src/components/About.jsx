import { Heart, Leaf, Flame } from "lucide-react";

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900"
          alt="Traditional Indian meal"
        />
        <div className="image-label">Made with tradition</div>
      </div>

      <div className="about-content">
        <span className="eyebrow">OUR STORY</span>
        <h2>Good Food. Great Memories.</h2>

        <p>
          At Spice Garden, we believe food is more than just a meal.
          It is a celebration of culture, family and togetherness.
        </p>

        <p>
          Inspired by traditional Indian recipes, we bring you
          delicious flavours made with carefully selected spices
          and fresh ingredients.
        </p>

        <div className="features">
          <div>
            <Leaf />
            <span>Fresh Ingredients</span>
          </div>
          <div>
            <Flame />
            <span>Authentic Spices</span>
          </div>
          <div>
            <Heart />
            <span>Made with Love</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;