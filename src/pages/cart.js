import Header from '../components/layout/Header';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import { useCart } from '../context/CartContext';
import Link from 'next/link';

export default function CartPage() {
  const { items, itemCount } = useCart();

  if (itemCount === 0) {
    return (
      <div>
        <Header />
        <main className="cart-page">
          <div className="empty-cart">
            <h1>Tu carrito está vacío</h1>
            <p>Agrega algunos productos para continuar.</p>
            <Link href="/products">
              <button className="continue-shopping-btn">
                Continuar Comprando
              </button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <main className="cart-page">
        <h1>Carrito de Compras</h1>
        <div className="cart-container">
          <div className="cart-items">
            {items.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
          <div className="cart-sidebar">
            <CartSummary />
          </div>
        </div>
      </main>
    </div>
  );
}