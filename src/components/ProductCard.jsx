import React from 'react';
import { useShop } from '../context/ShopContext';
import { ShoppingBag, Heart, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCard = ({ product, onQuickView }) => {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <motion.div 
      className="product-card"
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {product.badge && (
        <span className={`product-badge ${product.oldPrice ? 'sale' : ''}`}>
          {product.badge}
        </span>
      )}
      
      <div className="product-actions-overlay">
        <button 
          className={`product-action-btn ${isWishlisted ? 'wishlisted' : ''}`}
          onClick={() => toggleWishlist(product.id)}
        >
          <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
        </button>
        <button className="product-action-btn" onClick={onQuickView}>
          <Eye size={18} />
        </button>
      </div>

      <div className="product-image-wrap" onClick={onQuickView} style={{ cursor: 'pointer' }}>
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>

      <div className="product-info">
        <div className="product-brand">{product.brand}</div>
        <div className="product-name">{product.name}</div>
        <div className="product-price">
          <span className="product-current-price">{product.price} DT</span>
          {product.oldPrice && <span className="product-old-price">{product.oldPrice} DT</span>}
        </div>
        <div className="product-colors">
          {product.colors.map((color, idx) => (
            <span 
              key={idx} 
              className={`product-color-dot ${idx === 0 ? 'active' : ''}`}
              style={{ background: color }}
            />
          ))}
        </div>
        <button className="product-add-btn" onClick={() => addToCart(product.id)}>
          <ShoppingBag size={16} /> Ajouter au Panier
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
