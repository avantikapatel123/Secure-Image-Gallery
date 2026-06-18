import ImageSlider from "../components/ImageSlider";
import { GalleryData } from "../Data/GalleryData";

function Home() {
  return (
    <section className="page home-page">
      <div className="page-heading">
        <p className="eyebrow">Secure Image Gallery Dashboard</p>
        <h1>Explore curated images with protected favorites.</h1>
        <p>
          Browse the public gallery, open dynamic image details, and log in to
          view saved favorites.
        </p>
      </div>
      <ImageSlider images={GalleryData} />
    </section>
  );
}

export default Home;
