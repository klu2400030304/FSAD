import { useCart } from '../../context/CartContext';
import Button from '../../components/common/Button';
import { formatCurrency } from '../../utils/formatCurrency';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, getTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty</h2>
        <p>Add some beautiful tribal crafts to your cart!</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="item-details">
              <h3>{item.name}</h3>
              <p>{formatCurrency(item.price)}</p>
            </div>
            <div className="quantity-controls">
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </div>
            <div className="item-total">
              {formatCurrency(item.price * item.quantity)}
            </div>
            <button onClick={() => removeFromCart(item.id)} className="remove-btn">Remove</button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h2>Total: {formatCurrency(getTotal())}</h2>
        <div className="cart-actions">
          <Button onClick={clearCart} variant="secondary">Clear Cart</Button>
          <Button>Proceed to Checkout</Button>
        </div>
      </div>
    </div>
  );
}
