import React from 'react';
import { useShop } from '../context/ShopContext';
import { X, ShoppingBag, Plus, Minus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CartSidebar = () => {
  const { cart, products, isCartOpen, setIsCartOpen, updateCartQty, removeFromCart } = useShop();

  const cartItems = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    return { ...product, qty: item.qty };
  });

  const total = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div 
            className="cart-overlay active"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
          />
          <motion.aside 
            className="cart-sidebar active"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <div className="cart-header">
              <h3><ShoppingBag size={20} /> Votre Panier</h3>
              <button className="cart-close" onClick={() => setIsCartOpen(false)}><X size={24} /></button>
            </div>

            <div className="cart-items">
              {cartItems.length === 0 ? (
                <div className="cart-empty">
                  <ShoppingBag size={48} />
                  <p>Votre panier est vide</p>
                  <button className="btn btn-outline btn-sm" onClick={() => setIsCartOpen(false)}>
                    Voir les Produits
                  </button>
                </div>
              ) : (
                cartItems.map(item => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} />
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <span className="cart-item-price">{item.price} DT</span>
                      <div className="cart-item-qty">
                        <button onClick={() => updateCartQty(item.id, -1)}><Minus size={14} /></button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateCartQty(item.id, 1)}><Plus size={14} /></button>
                      </div>
                    </div>
                    <button className="cart-item-remove" onClick={() => removeFromCart(item.id)}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="cart-footer" style={{ display: 'block' }}>
                <div className="cart-total">
                  <span>Total</span>
                  <span className="cart-total-price">{total} DT</span>
                </div>
                <a 
                  href={`https://wa.me/21612345678?text=Bonjour ! Je souhaite commander: ${cartItems.map(i => `${i.name} (x${i.qty})`).join(', ')}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-full"
                >
                  <span>Commander via WhatsApp</span>
                  <i className="ri-whatsapp-line"></i>
                </a>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;
