function ImageSlider({ images }) {
  return (
    <div className="image-slider">
      {images.map((image) => (
        <article className="slider-card" key={image.id}>
          <img src={image.imageUrl} alt={image.title} />
          <div>
            <span>{image.category}</span>
            <h3>{image.title}</h3>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ImageSlider;
