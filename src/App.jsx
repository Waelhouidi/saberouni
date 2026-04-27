import React, { useState } from 'react';
import { useShop } from './context/ShopContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';
import QuickView from './components/QuickView';
import { motion } from 'framer-motion';
import { LayoutGrid, Footprints, Shirt, Hoodie, Search } from 'lucide-react';

const App = () => {
  const { products, searchQuery } = useShop();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = products.filter(p => {
    const matchesFilter = activeFilter === 'all' || p.category === activeFilter;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const categories = [
    { id: 'chaussures', name: 'Chaussures', icon: <Footprints size={18} />, img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80" },
    { id: 'pantalons', name: 'Pantalons', icon: <LayoutGrid size={18} />, img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80" },
    { id: 'hoodies', name: 'Hoodies', icon: <Shirt size={18} />, img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80" },
    { id: 'chemises', name: 'Chemises', icon: <Shirt size={18} />, img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80" },
  ];

  return (
    <div className="app">
      <Navbar />
      <Hero />

      {/* Brands Marquee */}
      <section className="brands-marquee">
        <div className="marquee-track">
          {[...Array(2)].map((_, i) => (
            <React.Fragment key={i}>
              <span className="brand-item">NIKE</span>
              <span className="brand-dot">◆</span>
              <span className="brand-item">ADIDAS</span>
              <span className="brand-dot">◆</span>
              <span className="brand-item">JORDAN</span>
              <span className="brand-dot">◆</span>
              <span className="brand-item">NEW BALANCE</span>
              <span className="brand-dot">◆</span>
              <span className="brand-item">PUMA</span>
              <span className="brand-dot">◆</span>
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Explorer</span>
            <h2 className="section-title">Nos <span className="gradient-text">Catégories</span></h2>
          </div>
          <div className="categories-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            {categories.map(cat => (
              <motion.div 
                key={cat.id} 
                className="category-card"
                whileHover={{ y: -10 }}
                onClick={() => {
                  setActiveFilter(cat.id);
                  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
                }}
                style={{ cursor: 'pointer' }}
              >
                <div className="category-img-wrap" style={{ height: '200px' }}>
                  <img src={cat.img} alt={cat.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="category-info" style={{ padding: '20px' }}>
                  <h3>{cat.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Tendance</span>
            <h2 className="section-title">Notre <span className="gradient-text">Collection</span></h2>
          </div>

          <div className="filter-tabs">
            <button 
              className={`filter-tab ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              Tout
            </button>
            {categories.map(cat => (
              <button 
                key={cat.id}
                className={`filter-tab ${activeFilter === cat.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onQuickView={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        </div>
      </section>

      <CartSidebar />
      <QuickView product={selectedProduct} onClose={() => setSelectedProduct(null)} />

      
      <footer className="footer" style={{ padding: '60px 0', textAlign: 'center', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div className="footer-logo" style={{ marginBottom: '20px' }}>
            <span className="logo-text">SABROUNI</span>
          </div>
          <p>© 2026 Sabrouni. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
