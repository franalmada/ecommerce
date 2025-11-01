import Link from 'next/link';
import { useCart } from '../../../context/CartContext';
import { formatPrice } from '../../../utils/helpers';

export default function CartSummary() {
  const { total, itemCount, clearCart } = useCart();

  return (
    <div className="cart-summary">
      <h2>Resumen del Carrito</h2>
      <div className="summary-details">
        <div className="summary-row">
          <span>Productos:</span>
          <span>{itemCount}</span>
        </div>
        <div className="summary-row total">
          <span>Total:</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>
      <div className="summary-actions">
        <button 
          onClick={clearCart}
          className="clear-cart-btn"
        >
          Vaciar Carrito
        </button>
        <Link href="/checkout">
          <button className="checkout-btn" disabled={itemCount === 0}>
            Proceder al Pago
          </button>
        </Link>
      </div>
    </div>
  );
}