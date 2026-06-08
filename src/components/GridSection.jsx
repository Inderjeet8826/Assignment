

const GridSection = ({ 
  products, 
  categories, 
  activeCategory, 
  onCategoryChange, 
  onSelectProduct,
  selectedProductId 
}) => {
  
  const truncateText = (text, wordLimit) => {
    const words = text.split(' ');
    if (words.length > wordLimit) {
      return words.slice(0, wordLimit).join(' ') + '...';
    }
    return text;
  };

  return (
    <div className="grid-section">
      <h2 className="grid-heading">Why Whistle Premium?</h2>
      
      <div className="category-tabs">
        <button 
          className={`tab-btn ${activeCategory === 'all' ? 'active' : ''}`}
          onClick={() => onCategoryChange('all')}
        >
          All Collections
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className={`tab-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid-container">
        {products.slice(0, 4).map((product) => {
          const isSelected = product.id === selectedProductId;
          return (
            <div 
              key={product.id} 
              className={`grid-card ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelectProduct(product)}
            >
              <div className="grid-card-image-wrapper">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="grid-card-image"
                />
                <div className="grid-card-category-badge">{product.category}</div>
              </div>
              <div className="grid-card-body">
                <h3 className="grid-card-title">
                  {truncateText(product.title, 6)}
                </h3>
                <p className="grid-card-description">
                  {truncateText(product.description, 12)}
                </p>
                <div className="grid-card-footer">
                  <span className="grid-card-price">${product.price.toFixed(2)}</span>
                  <span className="grid-card-action">Select Item →</span>
                </div>
              </div>
            </div>
          );
        })}

        {products.length === 0 && (
          <div className="grid-empty-state">
            <p>No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GridSection;
