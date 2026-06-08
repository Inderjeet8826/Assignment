import { useState, useEffect } from 'react';
import HeroSection from './components/HeroSection';
import FeaturedSection from './components/FeaturedSection';
import GridSection from './components/GridSection';
import ProductModal from './components/ProductModal';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;

    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        
        if (active) {
          setProducts(data);
          setFilteredProducts(data);
          const uniqueCats = [...new Set(data.map((item) => item.category))];
          setCategories(uniqueCats);
          if (data.length > 0) {
            setSelectedProduct(data[0]);
          }
          setLoading(false);
        }
      } catch (err) {
        if (active) {
          setError('Failed to load products. Please check your network connection and try again.');
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      active = false;
    };
  }, [retryCount]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    if (category === 'all') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter((item) => item.category === category);
      setFilteredProducts(filtered);
    }
  };

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenModal = (product) => {
    setModalProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setRetryCount((prev) => prev + 1);
  };

  if (loading) {
    return (
      <div className="app-loader">
        <div className="spinner"></div>
        <p>Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-error-container">
        <div className="error-card">
          <div className="error-icon">⚠️</div>
          <h2 className="error-title">Something went wrong</h2>
          <p className="error-message">{error}</p>
          <button className="error-retry-btn" onClick={handleRetry}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <header className="main-header">
        <div className="header-container">
          <div className="logo-section">
            <span className="logo-brand">Whistle</span>
            <span className="logo-dot">.</span>
          </div>
          
          <nav className="header-nav">
            <a href="#hero" className="nav-link active">Home</a>
            <a href="#featured" className="nav-link">Featured</a>
            <a href="#grid" className="nav-link">Collections</a>
          </nav>
          
          <div className="header-actions">
            <button className="header-cta-btn" onClick={() => handleOpenModal(selectedProduct)}>
              Quick View
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        <section id="hero">
          <HeroSection product={selectedProduct} />
        </section>

        <section id="featured">
          <FeaturedSection product={selectedProduct} onLearnMore={handleOpenModal} />
        </section>

        <section id="grid">
          <GridSection 
            products={filteredProducts} 
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
            onSelectProduct={handleSelectProduct}
            selectedProductId={selectedProduct?.id}
          />
        </section>
      </main>

      <ProductModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        product={modalProduct} 
      />

      <footer className="main-footer">
        <div className="footer-container">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Whistle Premium Store. All rights reserved.
          </p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
