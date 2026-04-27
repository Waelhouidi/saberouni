import React from 'react';
import { X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';

const QuickView = ({ product, onClose }) => {
  const { addToCart } = useShop();

  if (!product) return null;

  return (
    <AnimatePresence>
      <div className="modal-overlay active" onClick={onClose} style={{ zIndex: 1300 }}>
        <motion.div 
          className="quickview-modal active"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="modal-close" onClick={onClose}><X size={20} /></button>
          <div className="quickview-content">
            <div className="quickview-image">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="quickview-info">
              <span className="quickview-brand">{product.brand}</span>
              <h2>{product.name}</h2>
              <div className="quickview-price">
                <span className="current-price">{product.price} DT</span>
                {product.oldPrice && <span className="old-price">{product.oldPrice} DT</span>}
              </div>
              <p className="quickview-desc">{product.desc}</p>
              
              <div className="quickview-actions">
                <button 
                  className="btn btn-primary" 
                  onClick={() => { addToCart(product.id); onClose(); }}
                  style={{ flex: 1, justifyContent: 'center' }}
                >
                  <ShoppingBag size={20} />
                  <span>Ajouter au Panier</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default QuickView;
