import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('uk-UA').format(price);
  };

  return (
    <div className="product-card">
      <div className="product-header">
        <h3>{product.name}</h3>
        <span className="category-badge">{product.category}</span>
      </div>
      <div className="product-price">
        {formatPrice(product.price)} грн
      </div>
    </div>
  );
};

export default ProductCard;