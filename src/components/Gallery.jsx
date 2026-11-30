const photos = [
  {
    image: "photo-1546833999-b9f581a1996d",
    alt: "Traditional Indian food platter",
  },
  {
    image: "photo-1567188040759-fb8a883dc6d8",
    alt: "Indian paneer dish",
  },
  {
    image: "photo-1631452180519-c014fe946bc7",
    alt: "Indian curry",
  },
  {
    image: "photo-1517248135467-4c7edcad34c4",
    alt: "Restaurant dining interior",
  },
];

function Gallery() {
  return (
    <section className="section gallery-section" id="gallery">
      <div className="section-heading">
        <span className="eyebrow">A FEAST FOR YOUR EYES</span>
        <h2>Our Food & Moments</h2>
        <p>A little glimpse of what makes every visit special.</p>
      </div>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <div className="gallery-item" key={photo.image}>
            <img
              src={`https://images.unsplash.com/${photo.image}?w=800`}
              alt={photo.alt}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;