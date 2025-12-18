import React from 'react';

function Card({ product }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.img} alt={product.title} />
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">₹{product.price}</p>
        <button className="add-to-cart-btn">Add to Cart</button>
      </div>
    </div>
  );
}

export default Card;