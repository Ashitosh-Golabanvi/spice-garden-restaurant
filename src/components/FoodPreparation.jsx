import { useEffect, useRef } from "react";
import { ArrowUpRight, Play } from "lucide-react";

const preparationVideos = [
  {
    title: "The Art of Indian Cooking",
    description: "Traditional ingredients, carefully prepared.",
    src: "https://www.pexels.com/download/video/8811079/",
    poster: "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    creator: "Yan Krukau",
    creditUrl: "https://www.pexels.com/video/person-preparing-a-food-8811070/",
  },
  {
    title: "Rich & Flavourful Curries",
    description: "A slow simmer brings every spice to life.",
    src: "https://www.pexels.com/download/video/36886082/",
    poster: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=900&q=80",
    creator: "Subhrajyoti Paul",
    creditUrl: "https://www.pexels.com/video/traditional-indian-curry-cooking-in-kitchen-36886082/",
  },
  {
    title: "Fresh Spice & Ingredients",
    description: "The little details behind memorable flavour.",
    src: "https://www.pexels.com/download/video/30044755/",
    poster: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=900&q=80",
    creator: "Deep Pandey",
    creditUrl: "https://www.pexels.com/video/delicious-indian-veg-curry-cooking-close-up-30044755/",
  },
  {
    title: "Made Fresh, Served Warm",
    description: "A familiar favourite, made by hand.",
    src: "https://www.pexels.com/download/video/10977367/",
    poster: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&q=80",
    creator: "Deepa Godiawala",
    creditUrl: "https://www.pexels.com/video/person-making-indian-roti-flatbread-10977367/",
  },
];

function FoodPreparation() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const videos = section.querySelectorAll("video");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
              // If autoplay is blocked, the poster remains visible.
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
    <section className="section food-preparation-section" id="kitchen" ref={sectionRef}>
      <div className="section-heading">
        <span className="eyebrow">A LITTLE BEHIND THE FLAVOUR</span>
        <h2>From Our Kitchen</h2>
        <p>Discover the care, craft and flavour that go into every preparation.</p>
      </div>

      <div className="preparation-grid">
        {preparationVideos.map((item) => (
          <article className="preparation-card" key={item.title}>
            <div className="preparation-media">
              <video
                className="preparation-video"
                src={item.src}
                poster={item.poster}
                muted
                loop
                playsInline
                preload="none"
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
              <a
                className="preparation-credit"
                href={item.creditUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`View video by ${item.creator} on Pexels`}
                title={`Video by ${item.creator} on Pexels`}
              >
                <ArrowUpRight size={17} />
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="preparation-note">
        Video footage via Pexels. These are illustrative kitchen clips, not
        recordings of Spice Garden's own kitchen.
      </p>
    </section>
  );
}

export default FoodPreparation;
