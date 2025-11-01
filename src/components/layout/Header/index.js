import Link from 'next/link';
import { useCart } from '../../../context/CartContext';

export default function Header() {
  const { itemCount } = useCart();

  return (
    <header className="header">
      <div className="header-container">
        <Link href="/" className="logo">
          <h1>Mi Tienda</h1>
        </Link>
        
        <nav className="navigation">
          <Link href="/">Inicio</Link>
          <Link href="/products">Productos</Link>
          <Link href="/cart" className="cart-link">
            <div className="cart-icon">
              <svg 
                className="cart-svg" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2"
              >
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              
              {itemCount > 0 && (
                <span className="cart-badge">
                  {itemCount}
                </span>
              )}
            </div>
          </Link>
        </nav>
      </div>
    </header>
  );
}