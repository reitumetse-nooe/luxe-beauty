import { useState } from "react";

function ServiceCard({ title, description, price, image }) {
  const [isImageOpen, setIsImageOpen] = useState(false);

  return (
    <>
      <div className="service-card">

        <div
          className="service-image-container"
          onClick={() => setIsImageOpen(true)}
        >
          <img
            src={image}
            alt={title}
            className="service-image"
          />

          <div className="image-overlay">
            <span>View Image</span>
          </div>
        </div>

        <div className="service-content">
          <h3>{title}</h3>

          <p>{description}</p>

          <h4>{price}</h4>
        </div>

      </div>

      {isImageOpen && (
        <div
          className="image-modal"
          onClick={() => setIsImageOpen(false)}
        >
          <button
            className="close-modal"
            onClick={() => setIsImageOpen(false)}
          >
            &times;
          </button>

          <img
            src={image}
            alt={title}
            className="modal-image"
            onClick={(event) => event.stopPropagation()}
          />

          <p className="modal-title">{title}</p>
        </div>
      )}
    </>
  );
}

export default ServiceCard;