import { Link, useParams } from "react-router-dom";
import { GalleryData } from "../Data/GalleryData";

function ImageDetail() {
  const { id } = useParams();
  const image = GalleryData.find((item) => item.id === id);

  if (!image) {
    return (
      <div className="page">
        <h1>Image Not Found</h1>
        <Link className="button-link" to="/gallery">
          Back to Gallery
        </Link>
      </div>
    );
  }

  return (
    <div className="page detail-page">
      <img src={image.imageUrl} alt={image.title} />
      <div className="detail-content">
        <span>{image.category}</span>
        <h1>{image.title}</h1>
        <p>{image.description}</p>
        <Link className="button-link" to="/gallery">
          Back to Gallery
        </Link>
      </div>
    </div>
  );
}

export default ImageDetail;
