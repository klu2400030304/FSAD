import { useState, useEffect } from 'react';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';

export default function VerifyContent() {
  const [pendingProducts, setPendingProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching pending products
    setTimeout(() => {
      setPendingProducts([
        {
          id: 1,
          name: 'Tribal Basket',
          artisan: 'Maria Santos',
          description: 'Handwoven basket with traditional patterns',
          image: 'https://via.placeholder.com/300x200?text=Basket',
          submittedDate: '2024-01-10'
        },
        {
          id: 2,
          name: 'Ceramic Pot',
          artisan: 'John Doe',
          description: 'Pottery item with tribal motifs',
          image: 'https://via.placeholder.com/300x200?text=Pot',
          submittedDate: '2024-01-12'
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const reviewProduct = (product) => {
    setSelectedProduct(product);
  };

  const approveProduct = () => {
    // Simulate approval
    alert('Product approved!');
    setPendingProducts(pendingProducts.filter(p => p.id !== selectedProduct.id));
    setSelectedProduct(null);
    setFeedback('');
  };

  const rejectProduct = () => {
    if (!feedback.trim()) {
      alert('Please provide feedback for rejection.');
      return;
    }
    // Simulate rejection
    alert('Product rejected with feedback sent.');
    setPendingProducts(pendingProducts.filter(p => p.id !== selectedProduct.id));
    setSelectedProduct(null);
    setFeedback('');
  };

  if (loading) return <Loader />;

  return (
    <div className="verify-content">
      <h1>Verify Content</h1>

      {!selectedProduct ? (
        <div className="pending-products">
          <h2>Pending Products for Review</h2>
          <div className="products-list">
            {pendingProducts.map(product => (
              <div key={product.id} className="product-review-card">
                <img src={product.image} alt={product.name} />
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p><strong>Artisan:</strong> {product.artisan}</p>
                  <p>{product.description}</p>
                  <p><strong>Submitted:</strong> {product.submittedDate}</p>
                  <Button onClick={() => reviewProduct(product)}>Review</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="product-review">
          <h2>Review Product</h2>
          <div className="product-details">
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <div className="details">
              <h3>{selectedProduct.name}</h3>
              <p><strong>Artisan:</strong> {selectedProduct.artisan}</p>
              <p>{selectedProduct.description}</p>
            </div>
          </div>

          <div className="review-actions">
            <div className="feedback-section">
              <label htmlFor="feedback">Feedback (required for rejection)</label>
              <textarea
                id="feedback"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Provide feedback for the artisan..."
              />
            </div>

            <div className="buttons">
              <Button onClick={approveProduct} variant="primary">
                Approve
              </Button>
              <Button onClick={rejectProduct} variant="danger">
                Reject
              </Button>
              <Button onClick={() => setSelectedProduct(null)} variant="secondary">
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
