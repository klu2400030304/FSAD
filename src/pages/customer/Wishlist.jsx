import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import { formatCurrency } from '../../utils/formatCurrency';

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching wishlist
    setTimeout(() => {
      setWishlist([
        {
          id: 1,
          name: 'Handwoven Basket',
          price: 45,
          image: 'https://via.placeholder.com/200x150?text=Basket'
        },
        {
          id: 3,
          name: 'Wooden Mask',
          price: 60,
          image: 'https://via.placeholder.com/200x150?text=Mask'
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter(item => item.id !== id));
  };

  if (loading) return <Loader />;

  return (
    <div className="wishlist-page">
      <h1>My Wishlist</h1>

      {wishlist.length === 0 ? (
        <p>Your wishlist is empty.</p>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map(item => (
            <div key={item.id} className="wishlist-item">
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>{formatCurrency(item.price)}</p>
              <div className="item-actions">
                <Link to={`/product/${item.id}`}>
                  <Button variant="secondary">View</Button>
                </Link>
                <Button onClick={() => removeFromWishlist(item.id)} variant="danger">
                  Remove
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
