import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import { MOCK_PRODUCTS } from '../../utils/constants';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    // load from built-in and custom products
    const stored = localStorage.getItem('custom_products');
    const custom = stored ? JSON.parse(stored) : [];
    const all = [...MOCK_PRODUCTS, ...custom];
    const foundProduct = all.find(p => String(p.id) === String(id));
    if (foundProduct) {
      setProduct(foundProduct);
      setMainImage(foundProduct.images && foundProduct.images.length ? foundProduct.images[0] : foundProduct.image);
    }
    setLoading(false);
  }, [id]);

  if (loading) return <Loader />;

  return (
    <div className="product-details-page">
      <div className="product-details">
        <div className="product-gallery">
          <img src={mainImage} alt={product.name} className="main-image" />
          <div className="thumbnail-gallery">
            {product.images.map((img, index) => (
              <img 
                key={index} 
                src={img} 
                alt={`${product.name} ${index + 1}`} 
                onClick={() => setMainImage(img)}
                className={mainImage === img ? 'active' : ''}
              />
            ))}
          </div>
        </div>
        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="price">${product.price}</p>
          <p className="description">{product.fullDescription}</p>

          <div className="product-meta">
            <h3>Product Details</h3>
            <p><strong>Artisan:</strong> {product.artisan}</p>
            <p><strong>Location:</strong> {product.location}</p>
            <p><strong>Materials:</strong> {product.materials}</p>
          </div>

          <Button onClick={() => addToCart(product)}>Add to Cart</Button>
        </div>
      </div>
    </div>
  );
}
