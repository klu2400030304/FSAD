import { useState, useEffect } from 'react';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching orders
    setTimeout(() => {
      setOrders([
        {
          id: 1,
          customer: 'John Doe',
          product: 'Handwoven Basket',
          quantity: 2,
          total: 90,
          status: 'pending',
          date: '2024-02-20',
          image: '/images/products/bamboo-basket.jpg'
        },
        {
          id: 2,
          customer: 'Jane Smith',
          product: 'Wooden Mask',
          quantity: 1,
          total: 60,
          status: 'shipped',
          date: '2024-02-18',
          image: '/images/products/wooden-mask.jpg'
        },
        {
          id: 3,
          customer: 'Bob Johnson',
          product: 'Ceramic Pot',
          quantity: 3,
          total: 90,
          status: 'delivered',
          date: '2024-02-15',
          image: '/images/products/clay-pot.jpg'
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  if (loading) return <Loader />;

  return (
    <div className="orders">
      <h1>My Orders</h1>

      <div className="orders-list">
        {orders.map(order => (
          <div key={order.id} className="order-card">
            <div className="order-image">
              <img src={order.image} alt={order.product} />
            </div>
            <div className="order-details">
              <h3>{order.product}</h3>
              <p><strong>Customer:</strong> {order.customer}</p>
              <p><strong>Quantity:</strong> {order.quantity}</p>
              <p><strong>Total:</strong> ${order.total}</p>
              <p><strong>Date:</strong> {order.date}</p>
              <p className="order-status" data-status={order.status}>
                <strong>Status:</strong> {order.status}
              </p>
            </div>
            <div className="order-actions">
              {order.status === 'pending' && (
                <Button onClick={() => updateOrderStatus(order.id, 'shipped')}>
                  Mark as Shipped
                </Button>
              )}
              {order.status === 'shipped' && (
                <Button onClick={() => updateOrderStatus(order.id, 'delivered')}>
                  Mark as Delivered
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}