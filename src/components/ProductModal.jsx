

const ProductModal = ({ isOpen, onClose, product }) => {
  if (!isOpen || !product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-category">{product.category}</span>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="modal-image-container">
            <img src={product.image} alt={product.title} className="modal-image" />
          </div>
          <div className="modal-info">
            <h3 className="modal-title">{product.title}</h3>
            <div className="modal-price-row">
              <span className="modal-price">${product.price.toFixed(2)}</span>
              <span className="modal-old-price">${(product.price * 1.5).toFixed(2)}</span>
            </div>
            <p className="modal-description">{product.description}</p>
            <button 
              className="modal-action-btn" 
              onClick={() => alert('Product added to shopping cart')}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
