import { Link } from "react-router-dom";
import { GalleryData } from "../Data/GalleryData";

function Gallery() {
  return (
    <div className="page">
      <h1>Gallery</h1>

      <div className="gallery-grid">
        {GalleryData.map((item) => (
          <article className="gallery-card" key={item.id}>
            <img src={item.imageUrl} alt={item.title} />
            <div className="gallery-card-content">
              <span>{item.category}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <Link to={`/image/${item.id}`}>View Details</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Gallery;
