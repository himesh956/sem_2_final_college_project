import React from "react";
import { categories } from "../data/products";

function CategoryBar({ selected, onSelect }) {
  return (
    <div className="category-bar">
      <div className="category-inner">
        <span className="hamburger-menu">
          <i className="fas fa-bars"></i> All
        </span>
        {categories.map((cat) => (
          <span
            key={cat}
            className={`cat-item ${selected === cat ? "cat-active" : ""}`}
            onClick={() => onSelect(cat)}
          >
            {cat}
          </span>
        ))}
        <span className="cat-item">Today's Deals</span>
        <span className="cat-item">Customer Service</span>
        <span className="cat-item">Prime</span>
        <span className="cat-item">New Releases</span>
      </div>
    </div>
  );
}

export default CategoryBar;