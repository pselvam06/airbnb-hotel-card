import React from "react";
import "./HotelCard.css";

export default function HotelCard({
  image,
  title,
  location,
  rating,
  reviews,
  pricePerNight,
  isSuperhost,
}) {
  return (
    <div className="card hotel-card shadow-sm border-0">
      <div className="position-relative">
        <img
          src={image}
          className="card-img-top"
          alt={title}
          style={{ height: "220px", objectFit: "cover" }}
        />
        {isSuperhost && (
          <span className="badge bg-danger position-absolute top-0 start-0 m-2">
            Superhost
          </span>
        )}
      </div>
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text text-muted">{location}</p>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            ⭐ {rating} ({reviews})
          </div>
          <div>
            <strong>₹{pricePerNight}</strong> / night
          </div>
        </div>
      </div>
    </div>
  );
}
