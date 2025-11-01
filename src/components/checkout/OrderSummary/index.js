import { formatPrice } from '../../../utils/helpers';

export default function OrderSummary({ items, total, itemCount }) {
  return (
    <div className="order-summary">
      <h2>Resumen de tu Pedido</h2>
      
      <div className="order-items">
        {items.map(item => (
          <div key={item.id} className="order-item">
            <div className="item-info">
              <h4>{item.name}</h4>
              <p>Cantidad: {item.quantity}</p>
            </div>
            <div className="item-price">
              {formatPrice(item.price * item.quantity)}
            </div>
          </div>
        ))}
      </div>

      <div className="order-total">
        <div className="total-row">
          <span>Subtotal:</span>
          <span>{formatPrice(total)}</span>
        </div>
        <div className="total-row">
          <span>Envío:</span>
          <span>Gratis</span>
        </div>
        <div className="total-row final-total">
          <span>Total:</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  );
}