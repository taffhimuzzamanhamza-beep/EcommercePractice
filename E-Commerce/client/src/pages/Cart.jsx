import { Link } from 'react-router-dom';

function Cart({ cart, onUpdateQuantity, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="text-center py-5">
        <h2>Your cart is empty</h2>
        <p>Add some products to your cart to see them here.</p>
        <Link to="/home" className="btn btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Your Cart</h2>
        <Link to="/home" className="btn btn-outline-secondary">Continue Shopping</Link>
      </div>
      {cart.map((item) => (
        <div className="card mb-3" key={item.id}>
          <div className="card-body d-flex flex-wrap align-items-center gap-3">
            <img src={item.image} alt={item.title} style={{ width: 90, height: 90, objectFit: 'contain' }} />
            <div className="flex-grow-1">
              <h6>{item.title}</h6>
              <p className="mb-0">${item.price.toFixed(2)} each</p>
            </div>
            <div className="d-flex align-items-center gap-2">
              <button className="btn btn-outline-secondary btn-sm" onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity">−</button>
              <span>{item.quantity}</span>
              <button className="btn btn-outline-secondary btn-sm" onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity">+</button>
            </div>
            <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            <button className="btn btn-outline-danger btn-sm" onClick={() => onRemove(item.id)}>Remove</button>
          </div>
        </div>
      ))}
      <div className="text-end mt-4">
        <h4>Total: ${total.toFixed(2)}</h4>
      </div>
    </div>
  );
}

export default Cart;
