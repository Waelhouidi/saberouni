import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Flame, Truck, ShieldCheck, RefreshCcw } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>
      <div className="container hero-container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="hero-badge">
            <Flame size={16} /> Nouvelle Collection 2026
          </span>
          <h1 className="hero-title">
            L'Élégance <br />
            <span className="gradient-text">Redéfinie</span>
          </h1>
          <p className="hero-subtitle">
            Découvrez les dernières tendances en chaussures, hoodies et vêtements.
            Nike, Adidas Samba et plus — le style qui vous ressemble.
          </p>
          <div className="hero-cta">
            <a href="#products" className="btn btn-primary">
              <span>Explorer la Collection</span>
              <ArrowRight size={18} />
            </a>
            <a href="#categories" className="btn btn-outline">
              <span>Nos Catégories</span>
            </a>
          </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">500</span><span className="stat-plus">+</span>
              <span className="stat-label">Produits</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">50</span><span className="stat-plus">+</span>
              <span className="stat-label">Marques</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">2000</span><span className="stat-plus">+</span>
              <span className="stat-label">Clients</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="hero-visual"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="hero-shoe-container">
            <div className="hero-glow"></div>
            <img 
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80" 
              alt="Chaussure Nike" 
              className="hero-shoe-img" 
            />
            <div className="hero-price-tag">
              <span className="price-label">À partir de</span>
              <span className="price-value">189 DT</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
