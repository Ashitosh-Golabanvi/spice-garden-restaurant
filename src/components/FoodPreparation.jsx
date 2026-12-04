
import { useEffect, useRef } from "react";
import { Play } from "lucide-react";

const preparationVideos = [
  {
    title: "The Art of Indian Cooking",
    description: "Traditional ingredients, carefully prepared.",
    src: "/videos/biryani-preparation.mp4",
  },
  {
    title: "Rich & Flavourful Curries",
    description: "A slow simmer brings every spice to life.",
    src: "/videos/paneer-curry.mp4",
  },
  {
    title: "Fresh Spice & Ingredients",
    description: "The little details behind memorable flavour.",
    src: "/videos/spice-mixing.mp4",
  },
  {
    title: "Made Fresh, Served Warm",
    description: "A familiar favourite, made by hand.",
    src: "/videos/food-plating.mp4",
  },
];

function FoodPreparation() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const videos = section.querySelectorAll("video");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      videos.forEach((video) => video.pause());
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;

          if (entry.isIntersecting) {
            video.play().catch(() => {
              // Browser autoplay may be blocked.
            });
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.2, rootMargin: "120px 0px" }
    );

    videos.forEach((video) => observer.observe(video));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="section food-preparation-section"
      id="kitchen"
      ref={sectionRef}
    >
      <div className="section-heading">
        <span className="eyebrow">A LITTLE BEHIND THE FLAVOUR</span>
        <h2>From Our Kitchen</h2>
        <p>
          Discover the care, craft and flavour that go into every preparation.
        </p>
      </div>

      <div className="preparation-grid">
        {preparationVideos.map((item) => (
          <article className="preparation-card" key={item.title}>
            <div className="preparation-media">
              <video
                className="preparation-video"
                src={item.src}
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={item.title}
              />

              <span className="preparation-play" aria-hidden="true">
                <Play size={17} fill="currentColor" />
              </span>

              <span className="preparation-label">IN THE KITCHEN</span>
            </div>

            <div className="preparation-info">
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="preparation-note">
        AI-generated illustrative food preparation videos.
      </p>
    </section>
  );
}

export default FoodPreparation;
