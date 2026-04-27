import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { ShoppingBag, Heart, Moon, Sun, Search, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { cart, wishlist, theme, toggleTheme, setIsCartOpen, setIsSearchOpen } = useShop();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#" className="nav-logo">
          <div className="logo-icon">S</div>
          <span className="logo-text">SABROUNI</span>
        </a>

        <nav className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <a href="#home" className="nav-link active" onClick={() => setIsMobileMenuOpen(false)}>Accueil</a>
          <a href="#categories" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Catégories</a>
          <a href="#products" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Produits</a>
          <a href="#contact" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
        </nav>

        <div className="nav-actions">
          <button className="nav-action-btn" onClick={() => setIsSearchOpen(true)} aria-label="Search">
            <Search size={20} />
          </button>
          <button className="nav-action-btn" onClick={toggleTheme} aria-label="Theme Toggle">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button className="nav-action-btn" onClick={() => setIsCartOpen(true)} aria-label="Cart">
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
          <button className="nav-action-btn" aria-label="Wishlist">
            <Heart size={20} />
            {wishlist.length > 0 && <span className="wishlist-count">{wishlist.length}</span>}
          </button>
          <button className="mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
