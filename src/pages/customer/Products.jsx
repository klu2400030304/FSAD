import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import { MOCK_PRODUCTS } from '../../utils/constants';

const CATEGORIES = ['basketry', 'pottery', 'textiles', 'woodwork', 'jewelry'];

export default function Products() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [displayedProducts, setDisplayedProducts] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('custom_products');
    const custom = stored ? JSON.parse(stored) : [];
    setProducts([...MOCK_PRODUCTS, ...custom]);
  }, []);

  useEffect(() => {
    if (!products) return;
    
    if (selectedCategory) {
      setDisplayedProducts(products.filter(p => p.category === selectedCategory));
    } else {
      setDisplayedProducts(products);
    }
  }, [products, selectedCategory]);

  if (!products) return <Loader />;

  return (
    <div className="products-page">
      <section className="products-filter-section">
        <h2>Categories</h2>
        <div className="category-buttons">
          <button 
            className={`category-btn ${!selectedCategory ? 'active' : ''}`}
            onClick={() => setSelectedCategory(null)}
          >
            All Products
          </button>
          {CATEGORIES.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </section>

      <section className="products-section">
        <h2>
          {selectedCategory ? `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Products` : 'All Products'}
        </h2>
        {displayedProducts.length === 0 ? (
          <p className="no-products">No products found in this category.</p>
        ) : (
          <div className="products-grid">
            {displayedProducts.map(product => (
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
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
