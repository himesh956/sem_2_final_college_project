import React from "react";
import ProductCard from "./ProductCard";

function ProductGrid({ products, onAddToCart }) {
  return (
    <div className="product-section">
      <div className="section-header">
        <h2>🛒 Featured Products</h2>
        <a href="#" className="see-all">
          See all deals <i className="fas fa-arrow-right"></i>
        </a>
      </div>
      {products.length === 0 ? (
        <div className="no-products">
          <i className="fas fa-search fa-3x"></i>
          <p>No products found. Try a different search!</p>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductGrid;