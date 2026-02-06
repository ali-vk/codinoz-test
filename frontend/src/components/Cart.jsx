import "./Cart.css";

export default function Cart({ orders, onIncrement, onDecrement, onSave }) {
  const grandTotal = orders.reduce(
    (sum, order) => sum + order.price * order.quantity,
    0,
  );
  return (
    <div className="order-panel">
      <div className="order-container">
        <div className="order-header">
          <span>Item name</span>
          <span>Qty</span>
          <span>Price</span>
          <span>Total</span>
        </div>

        <div className="order-list">
          {orders.map((order) => {
            const total = order.price * order.quantity;
            return (
              <div key={order.id} className="order-row">
                <span>{order.name}</span>
                <span className="qty-control">
                  <button onClick={() => onDecrement(order.id)}>-</button>
                  <span>{order.quantity}</span>
                  <button onClick={() => onIncrement(order.id)}>+</button>
                </span>
                <span>{order.price}</span>
                <span>{total}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="pos-footer">
        <span>Grand Total: {grandTotal}</span>
        <button onClick={onSave}>Save</button>
      </div>
    </div>
  );
}
