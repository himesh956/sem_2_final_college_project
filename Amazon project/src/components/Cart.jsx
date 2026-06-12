import React from "react";

function Cart({ items, onClose, onRemove, onUpdateQuantity }) {
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <div className="cart-overlay" onClick={onClose}></div>
      <div className="cart-sidebar">
        <div className="cart-header">
          <h2>
            <i className="fas fa-shopping-cart"></i> Shopping Cart
            <span className="cart-item-count">({totalItems} items)</span>
          </h2>
          <button className="cart-close" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="cart-items">
          {items.length === 0 ? (
            <div className="cart-empty">
              <i className="fas fa-shopping-cart fa-4x"></i>
              <p>Your cart is empty!</p>
              <button className="continue-shopping" onClick={onClose}>
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-img"
                />
                <div className="cart-item-details">
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-price">
                    ₹{(item.price * item.quantity).toLocaleString()}
                  </p>
                  <p className="cart-item-unit">
                    ₹{item.price.toLocaleString()} each
                  </p>
                  <div className="cart-qty">
                    <button
                      className="qty-btn"
                      onClick={() => onUpdateQuantity(item.id, -1)}
                    >
                      −
                    </button>
                    <span className="qty-num">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => onUpdateQuantity(item.id, 1)}
                    >
                      +
                    </button>
                    <button
                      className="remove-btn"
                      onClick={() => onRemove(item.id)}
                    >
                      <i className="fas fa-trash"></i> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Subtotal ({totalItems} items):</span>
              <span className="total-price">₹{total.toLocaleString()}</span>
            </div>
            <button className="checkout-btn">
              Proceed to Buy <i className="fas fa-arrow-right"></i>
            </button>
            <p className="cart-note">
              <i className="fas fa-shield-alt"></i> Safe and Secure Payments
            </p>
          </div>
        )}
      </div>
    </>
  );
}

export default Cart;