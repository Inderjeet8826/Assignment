

const FeaturedSection = ({ product, onLearnMore }) => {
  if (!product) return null;

  const oldPrice = `$${(product.price * 1.5).toFixed(2)}`;
  const currentPrice = `$${product.price.toFixed(2)}`;

  const benefits = [
    'Special Inaugural Offer',
    'Free Shipping Over $50',
    '100% Authentic Products',
    'Easy 30-Day Returns'
  ];

  return (
    <div className="featured-section">
      <div className="benefits-banner">
        <div className="benefits-list">
          {benefits.map((item, index) => (
            <span key={index} className="benefits-item">
              {item} {index < benefits.length - 1 && <span className="banner-dot">•</span>}
            </span>
          ))}
        </div>
      </div>

      <div className="featured-container">
        <div className="featured-brand-info">
          <h2 className="featured-heading">
            Dream styles <br />
            achieved secretly
          </h2>
          <p className="featured-description-p1">
            Experience the superior quality of our premium product line, curated from top-tier materials.
            With certified vendors and thousands of verified orders, enjoy comfortable, hassle-free 
            delivery from our global distribution network.
          </p>
          <p className="featured-description-p2">
            Pricing is calculated directly and transparently. No hidden charges, customized discount packaging,
            and specialized shipping methods are applied for premium items.
          </p>
        </div>

        <div className="featured-product-card-wrapper">
          <div className="featured-product-card">
            <div className="card-left">
              <span className="card-category">{product.category}</span>
              <h3 className="card-product-title">
                {product.title.split(' ').slice(0, 4).join(' ')}
              </h3>
              
              <div className="card-pricing">
                <span className="card-old-price">{oldPrice}</span>
                <div className="card-new-price-wrapper">
                  <span className="card-starting-at">starting at</span>
                  <span className="card-new-price">{currentPrice}</span>
                </div>
                <span className="card-tax-info">inc. of all taxes & duties</span>
              </div>

              <ul className="card-bullets">
                <li>
                  <span className="checkmark-icon">✓</span>
                  Offer valid for a limited time
                </li>
                <li>
                  <span className="checkmark-icon">✓</span>
                  Easy financing & installment options
                </li>
              </ul>

              <button className="card-learn-more-btn" onClick={() => onLearnMore(product)}>
                Learn more <span className="arrow-icon">→</span>
              </button>
            </div>

            <div className="card-right">
              <img 
                src={product.image} 
                alt={product.title} 
                className="card-product-image"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedSection;
