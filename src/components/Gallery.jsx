// Import Components and Data
import ImageCard from "./ImageCard";
import images from "../data";

function Gallery() {
  return (
    <section id="gallery" className="page-container">
      <div id="home" className="intro">
        <p className="eyebrow">THE VISUAL JOURNAL</p>
        <h1>
          Explore the <span>Gallery.</span>
        </h1>
        <p className="intro-copy">
          A curated collection of places, details and moments that inspire.
        </p>

        <div className="gallery-meta">
          <span>
            <i className="status-dot"></i>
            {images.length} photographs
          </span>
          <span>NITHUJOE'S UPDATED COLLECTION — 2026</span>
        </div>
      </div>

      <div className="section-heading">
        <h2>Selected frames</h2>
        <p>SCROLL TO EXPLORE</p>
      </div>

      <div className="gallery-grid">
        {images.map((item) => (
          <ImageCard key={item.id} image={item} />
        ))}
      </div>
    </section>
  );
}

export default Gallery;
