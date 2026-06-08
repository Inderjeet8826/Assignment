

const HeroSection = ({ product }) => {
  if (!product) return null;

  const oldPrice = `$${(product.price * 1.5).toFixed(2)}`;
  const currentPrice = `$${product.price.toFixed(2)}`;

  return (
    <div className="hero-section">
      <div className="promo-banner">
        <span>
          Starting at <span className="old-price-strike">{oldPrice}</span>{' '}
          <strong className="new-price-highlight">{currentPrice}</strong>. Hurry! Offer ends soon.
        </span>
      </div>

      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Premium products for a <span className="dream-word">dream look</span>
          </h1>
          <p className="hero-subtitle">
            Explore {product.title.split(' ').slice(0, 3).join(' ')} and avail a free{' '}
            <span className="bold-consult">membership & gift</span>{' '}
            <span className="purple-gift">worth $25</span>
          </p>
        </div>
        <div className="hero-image-wrapper">
          <img 
            src={product.image} 
            alt={product.title} 
            className="hero-product-image"
          />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
