import { useState, useEffect } from 'react';
import Loader from '../../components/common/Loader';

export default function Dashboard() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching consultant dashboard stats
    setTimeout(() => {
      setStats({
        pendingReviews: 5,
        approvedProducts: 45,
        rejectedProducts: 2,
        totalReviews: 52
      });
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="consultant-dashboard">
      <h1>Cultural Consultant Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Pending Reviews</h3>
          <p className="stat-number">{stats.pendingReviews}</p>
        </div>

        <div className="stat-card">
          <h3>Approved Products</h3>
          <p className="stat-number">{stats.approvedProducts}</p>
        </div>

        <div className="stat-card">
          <h3>Rejected Products</h3>
          <p className="stat-number">{stats.rejectedProducts}</p>
        </div>

        <div className="stat-card">
          <h3>Total Reviews</h3>
          <p className="stat-number">{stats.totalReviews}</p>
        </div>
      </div>

      <div className="recent-activity">
        <h2>Recent Activity</h2>
        <ul>
          <li>Reviewed product "Tribal Mask" - Approved</li>
          <li>Reviewed product "Ceramic Vase" - Needs revision</li>
          <li>New product submitted for review</li>
          <li>Feedback sent to Artisan Maria</li>
        </ul>
      </div>
    </div>
  );
}