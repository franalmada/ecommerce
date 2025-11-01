import { useCart } from '../../../context/CartContext';
import { formatPrice } from '../../../utils/helpers'; // Importación añadida

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  // Verificar que el producto existe y tiene las propiedades necesarias
  if (!product || !product.image) {
    return null; // O mostrar un placeholder
  }

  const handleAddToCart = () => {
    addItem(product, 1);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">{formatPrice(product.price)}</span>
          <button 
            className="add-to-cart-btn"
            onClick={handleAddToCart}
          >
            Añadir al carrito
          </button>
        </div>
      </div>
    </div>
  );
}