import "./Modal.css";

export default function OrderModal({ orders, onClose, onSave }) {
  const grandTotal = orders.reduce((sum, o) => sum + o.price * o.quantity, 0);
  

  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        <h3>Order Summary</h3>
        <h2>
          {new Date().toLocaleDateString("en-UK", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </h2>

        {orders.map((order) => (
          <div key={order.id} className="modal-row">
            <span>{order.name}</span>
            <span>
              {order.quantity} × {order.price}
            </span>
            <span>{order.quantity * order.price}</span>
          </div>
        ))}

        <hr />

        <strong>Grand Total: {grandTotal}</strong>

        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>
          <button onClick={onSave}>Confirm</button>
        </div>
      </div>
    </div>
  );
}
