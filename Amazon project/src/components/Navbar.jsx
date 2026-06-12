import React, { useState } from "react";

function Navbar({ cartCount, onCartClick, searchQuery, onSearchChange }) {
  const [locationHover, setLocationHover] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="nav-logo">
        <span className="logo-text">amazon</span>
        <span className="logo-dot">.in</span>
      </div>

      {/* Delivery Location */}
      <div
        className="nav-deliver"
        onMouseEnter={() => setLocationHover(true)}
        onMouseLeave={() => setLocationHover(false)}
      >
        <i className="fas fa-location-dot nav-icon"></i>
        <div>
          <span className="deliver-top">Deliver to</span>
          <span className="deliver-bottom">India</span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="nav-search">
        <select className="search-select">
          <option>All</option>
          <option>Electronics</option>
          <option>Clothing</option>
          <option>Books</option>
        </select>
        <input
          type="text"
          placeholder="Search Amazon.in"
          value={searchQuery}
          onChange={onSearchChange}
          className="search-input"
        />
        <button className="search-btn">
          <i className="fas fa-search"></i>
        </button>
      </div>

      {/* Language */}
      <div className="nav-item">
        <span className="nav-flag">🇮🇳</span>
        <span className="nav-text">EN</span>
        <i className="fas fa-caret-down"></i>
      </div>

      {/* Account */}
      <div className="nav-item nav-account">
        <div>
          <span className="nav-top">Hello, Sign in</span>
          <span className="nav-bottom">
            Account &amp; Lists <i className="fas fa-caret-down"></i>
          </span>
        </div>
      </div>

      {/* Returns */}
      <div className="nav-item">
        <div>
          <span className="nav-top">Returns</span>
          <span className="nav-bottom">&amp; Orders</span>
        </div>
      </div>

      {/* Cart */}
      <div className="nav-cart" onClick={onCartClick}>
        <div className="cart-icon-wrap">
          <i className="fas fa-shopping-cart"></i>
          <span className="cart-count">{cartCount}</span>
        </div>
        <span className="nav-bottom">Cart</span>
      </div>
    </nav>
  );
}

export default Navbar;