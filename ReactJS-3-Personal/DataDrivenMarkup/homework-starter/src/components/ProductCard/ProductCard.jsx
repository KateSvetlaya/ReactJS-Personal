// src/components/ProductCard.jsx
import React from 'react';

const ProductCard = ({ product }) => {
    const { title, price, discount, imageUrl } = product;
    const discountedPrice = discount ? price * (1 - discount) : null;

    return (
        <div className="product-card">
            <img src={imageUrl} alt={title} />
            <h2>{title}</h2>
            {discountedPrice ? (
                <div>
                    <span className="old-price">{price} ₽</span>
                    <span className="new-price">{discountedPrice.toFixed(2)} ₽</span>
                </div>
            ) : (
                <span className="price">{price} ₽</span>
            )}
        </div>
    );
};

export default ProductCard;