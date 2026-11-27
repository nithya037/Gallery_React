// Reusable Image Card Component
function ImageCard(props) {

  return (
    <article className="image-card">

      <div className="image-wrapper">
        <img
          src={props.image.url}
          alt={props.image.title}
          loading="lazy"
        />
        <span className="image-number">
          {String(props.image.id).padStart(2, "0")}
        </span>
      </div>

      <div className="card-content">
        <p className="card-category">{props.image.category}</p>
        <h3>{props.image.title}</h3>
        <p className="card-description">{props.image.description}</p>
      </div>
      
    </article>
  );

}

export default ImageCard;
