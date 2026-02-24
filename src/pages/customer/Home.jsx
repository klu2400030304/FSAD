import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import { MOCK_PRODUCTS } from '../../utils/constants';

export default function Home() {
  console.log('Home component rendering');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    // Load built-in products and any custom products saved in localStorage
    const stored = localStorage.getItem('custom_products');
    const custom = stored ? JSON.parse(stored) : [];
    setProducts([...MOCK_PRODUCTS, ...custom]);
    setLoading(false);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="home-page">
      <section className="hero" style={{backgroundImage: `url('/images/banner.png')`}}>
        <div className="hero-overlay">
          <h1>Welcome to Tribal Crafts</h1>
          <p>Discover authentic handcrafted items from tribal artisans around the world.</p>
          <Link to="/products">
            <Button>Explore Products</Button>
          </Link>
        </div>
      </section>

      <section className="avatar-section">
        <img src="/images/avathar.png" alt="Avatar" className="home-avatar" />
      </section>

      <section className="products-section">
        <h2>Featured Products</h2>
        <div className="products-grid">
          {(() => {
            const featuredNames = ['Handwoven Basket', 'Ceramic Pot', 'Wooden Mask', 'Tribal Necklace', 'Handloom Textile'];
            const featured = featuredNames.map(name => products.find(p => p.name === name)).filter(Boolean);
            return featured.map(product => (
              <div key={product.id} className="product-card">
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <p className="price">${product.price}</p>
                <div className="product-actions">
                  <Link to={`/product/${product.id}`}>
                    <Button variant="secondary">View Details</Button>
                  </Link>
                  <Button onClick={() => addToCart(product)}>Add to Cart</Button>
                </div>
              </div>
            ));
          })()}
        </div>
      </section>
    </div>
  );
}