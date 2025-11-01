import Header from '../components/layout/Header';
import CheckoutForm from '../components/checkout/CheckoutForm';
import OrderSummary from '../components/checkout/OrderSummary';
import { useCart } from '../context/CartContext';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

export default function CheckoutPage() {
  const { items, total, itemCount } = useCart();
  const router = useRouter();

  // Redirigir si el carrito está vacío
  useEffect(() => {
    if (itemCount === 0) {
      router.push('/cart');
    }
  }, [itemCount, router]);

  if (itemCount === 0) {
    return (
      <div>
        <Header />
        <main className="checkout-page">
          <div className="empty-cart-redirect">
            <h2>Redirigiendo al carrito...</h2>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <main className="checkout-page">
        <h1>Finalizar Compra</h1>
        <div className="checkout-container">
          <div className="checkout-form-section">
            <CheckoutForm />
          </div>
          <div className="checkout-summary-section">
            <OrderSummary items={items} total={total} itemCount={itemCount} />
          </div>
        </div>
      </main>
    </div>
  );
}