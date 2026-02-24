import { useState, useEffect } from 'react';
import Loader from '../../components/common/Loader';
import { formatCurrency } from '../../utils/formatCurrency';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching orders
    setTimeout(() => {
      setOrders([
        {
          id: 1,
          date: '2024-01-15',
          status: 'Delivered',
          total: 75,
          items: [
            { name: 'Handwoven Basket', quantity: 1, price: 45 },
            { name: 'Ceramic Pot', quantity: 1, price: 30 }
          ]
        },
        {
          id: 2,
          date: '2024-01-10',
          status: 'Shipped',
          total: 60,
          items: [
            { name: 'Wooden Mask', quantity: 1, price: 60 }
          ]
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="orders-page">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <p>You haven't placed any orders yet.</p>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <h3>Order #{order.id}</h3>
                <span className={`status status-${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>
              <p>Date: {order.date}</p>
              <p>Total: {formatCurrency(order.total)}</p>

              <div className="order-items">
                <h4>Items:</h4>
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <span>{item.name} (x{item.quantity})</span>
                    <span>{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
