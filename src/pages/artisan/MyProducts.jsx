import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';

export default function MyProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching products
    setTimeout(() => {
      setProducts([
        {
          id: 1,
          name: 'Handwoven Basket',
          price: 45,
          image: '/images/products/bamboo-basket.jpg',
          status: 'approved',
          sales: 12
        },
        {
          id: 2,
          name: 'Ceramic Pot',
          price: 30,
          image: '/images/products/clay-pot.jpg',
          status: 'pending',
          sales: 0
        },
        {
          id: 3,
          name: 'Wooden Mask',
          price: 60,
          image: '/images/products/wooden-mask.jpg',
          status: 'approved',
          sales: 8
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const handleDelete = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== productId));
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="my-products">
      <div className="products-header">
        <h1>My Products</h1>
        <Link to="/artisan/add-product">
          <Button>Add New Product</Button>
        </Link>
      </div>

      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="price">${product.price}</p>
            <p className="status" data-status={product.status}>
              Status: {product.status}
            </p>
            <p className="sales">Sales: {product.sales}</p>
            <div className="product-actions">
              <Button variant="secondary" size="small">Edit</Button>
              <Button
                variant="secondary"
                size="small"
                onClick={() => handleDelete(product.id)}
                style={{ backgroundColor: '#e74c3c', color: 'white' }}
              >
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}