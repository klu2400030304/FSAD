import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';

export default function Dashboard() {
  const stats = {
    totalProducts: 12,
    totalOrders: 45,
    totalRevenue: 1250,
    pendingOrders: 3
  };

  return (
    <div className="dashboard">
      <h1>Artisan Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Products</h3>
          <p className="stat-number">{stats.totalProducts}</p>
          <img src="/images/products/bamboo-basket.jpg" alt="Products" className="stat-icon" />
        </div>

        <div className="stat-card">
          <h3>Total Orders</h3>
          <p className="stat-number">{stats.totalOrders}</p>
          <img src="/images/products/clay-pot.jpg" alt="Orders" className="stat-icon" />
        </div>

        <div className="stat-card">
          <h3>Total Revenue</h3>
          <p className="stat-number">${stats.totalRevenue}</p>
          <img src="/images/products/tribal-necklace.jpg" alt="Revenue" className="stat-icon" />
        </div>

        <div className="stat-card">
          <h3>Pending Orders</h3>
          <p className="stat-number">{stats.pendingOrders}</p>
          <img src="/images/products/wooden-mask.jpg" alt="Pending" className="stat-icon" />
        </div>
      </div>

      <div className="dashboard-actions">
        <Link to="/artisan/add-product">
          <Button>Add New Product</Button>
        </Link>
        <Link to="/artisan/products">
          <Button variant="secondary">Manage Products</Button>
        </Link>
        <Link to="/artisan/orders">
          <Button variant="secondary">View Orders</Button>
        </Link>
      </div>
    </div>
  );
}