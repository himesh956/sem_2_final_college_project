import React, { useState } from "react";

function Stars({ rating }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((s) => (
        <i
          key={s}
          className={`fas fa-star ${
            s <= Math.floor(rating)
              ? "star-full"
              : s - 0.5 <= rating
              ? "star-half"
              : "star-empty"
          }`}
        ></i>
      ))}
      <span className="rating-num">{rating}</span>
    </div>
  );
}

function ProductCard({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="product-card">
      {product.badge && (
        <span className={`badge badge-${product.badge.replace(/\s+/g, "-").toLowerCase()}`}>
          {product.badge}
        </span>
      )}
      <div className="product-img-wrap">
        <img src={product.image} alt={product.name} className="product-img" />
      </div>
      <div className="product-info">
        <p className="product-name">{product.name}</p>
        <Stars rating={product.rating} />
        <span className="review-count">
          {product.reviews.toLocaleString()} ratings
        </span>
        <div className="product-price">
          <span className="price-current">
            ₹{product.price.toLocaleString()}
          </span>
          <span className="price-original">
            ₹{product.originalPrice.toLocaleString()}
          </span>
          <span className="price-discount">{discount}% off</span>
        </div>
        <p className="free-delivery">
          <i className="fas fa-truck"></i> FREE Delivery by Tomorrow
        </p>
        <button
          className={`add-to-cart-btn ${added ? "btn-added" : ""}`}
          onClick={handleAdd}
        >
          {added ? (
            <>
              <i className="fas fa-check"></i> Added!
            </>
          ) : (
            "Add to Cart"
          )}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;