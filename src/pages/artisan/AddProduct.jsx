import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';

export default function AddProduct() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    materials: '',
    image: ''
  });
  const [availableImages, setAvailableImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Save product to localStorage as a simple dev store
    try {
      const stored = localStorage.getItem('custom_products');
      const custom = stored ? JSON.parse(stored) : [];
      const newProduct = {
        id: Date.now(),
        name: formData.name,
        description: formData.description,
        fullDescription: formData.description,
        price: parseFloat(formData.price) || 0,
        category: formData.category,
        materials: formData.materials,
        image: formData.image.startsWith('/images') ? formData.image : formData.image,
        images: formData.image.startsWith('/images') ? [formData.image] : [formData.image]
      };
      custom.push(newProduct);
      localStorage.setItem('custom_products', JSON.stringify(custom));
      alert('Product added locally. It will appear on the site now.');
      navigate('/artisan/products');
    } catch (err) {
      console.error(err);
      alert('Failed to save product locally.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // load available product images list
    fetch('/images/products/list.json')
      .then(r => r.json())
      .then(list => setAvailableImages(list || []))
      .catch(() => setAvailableImages([]));
  }, []);

  return (
    <div className="add-product">
      <h1>Add New Product</h1>

      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-group">
          <label htmlFor="name">Product Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="price">Price ($)</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            min="0"
            step="0.01"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select category</option>
            <option value="basketry">Basketry</option>
            <option value="pottery">Pottery</option>
            <option value="textiles">Textiles</option>
            <option value="woodwork">Woodwork</option>
            <option value="jewelry">Jewelry</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="materials">Materials Used</label>
          <input
            type="text"
            id="materials"
            name="materials"
            value={formData.materials}
            onChange={handleChange}
            placeholder="e.g., Natural fibers, clay, wood"
            required
          />
        </div>

        <div className="form-group">
          <label>Image</label>
          <div style={{display: 'flex', gap: '8px', alignItems: 'center'}}>
            <select name="image" value={formData.image} onChange={handleChange}>
              <option value="">Select existing image</option>
              {availableImages.map((img) => (
                <option key={img} value={`/images/products/${img}`}>{img}</option>
              ))}
            </select>
            <span>or</span>
            <input
              type="url"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
            />
          </div>
          <small>Either choose an existing image from the products folder or enter an external image URL.</small>
        </div>

        <Button type="submit" disabled={loading}>
          {loading ? 'Adding Product...' : 'Add Product'}
        </Button>
      </form>
    </div>
  );
}