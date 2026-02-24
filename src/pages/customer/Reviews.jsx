import { useState, useEffect } from 'react';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ productId: '', rating: 5, comment: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching reviews
    setTimeout(() => {
      setReviews([
        {
          id: 1,
          productName: 'Handwoven Basket',
          rating: 5,
          comment: 'Absolutely beautiful craftsmanship! Worth every penny.',
          date: '2024-01-20'
        },
        {
          id: 2,
          productName: 'Ceramic Pot',
          rating: 4,
          comment: 'Great quality, but shipping took longer than expected.',
          date: '2024-01-18'
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const handleSubmitReview = (e) => {
    e.preventDefault();
    // Simulate adding review
    const review = {
      id: reviews.length + 1,
      productName: 'New Product',
      ...newReview,
      date: new Date().toISOString().split('T')[0]
    };
    setReviews([review, ...reviews]);
    setNewReview({ productId: '', rating: 5, comment: '' });
  };

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  if (loading) return <Loader />;

  return (
    <div className="reviews-page">
      <h1>My Reviews</h1>

      <div className="add-review">
        <h2>Write a Review</h2>
        <form onSubmit={handleSubmitReview}>
          <div className="form-group">
            <label>Product</label>
            <select
              value={newReview.productId}
              onChange={(e) => setNewReview({...newReview, productId: e.target.value})}
              required
            >
              <option value="">Select a product</option>
              <option value="1">Handwoven Basket</option>
              <option value="2">Ceramic Pot</option>
              <option value="3">Wooden Mask</option>
            </select>
          </div>

          <div className="form-group">
            <label>Rating</label>
            <select
              value={newReview.rating}
              onChange={(e) => setNewReview({...newReview, rating: parseInt(e.target.value)})}
            >
              <option value={5}>5 Stars</option>
              <option value={4}>4 Stars</option>
              <option value={3}>3 Stars</option>
              <option value={2}>2 Stars</option>
              <option value={1}>1 Star</option>
            </select>
          </div>

          <div className="form-group">
            <label>Comment</label>
            <textarea
              value={newReview.comment}
              onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
              required
            />
          </div>

          <Button type="submit">Submit Review</Button>
        </form>
      </div>

      <div className="reviews-list">
        <h2>My Reviews</h2>
        {reviews.map(review => (
          <div key={review.id} className="review-card">
            <h3>{review.productName}</h3>
            <div className="rating">{renderStars(review.rating)}</div>
            <p>{review.comment}</p>
            <small>{review.date}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
