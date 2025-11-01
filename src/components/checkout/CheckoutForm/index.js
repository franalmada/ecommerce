import { useState } from 'react';
import { useCart } from '../../../context/CartContext';

export default function CheckoutForm() {
  const { clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    country: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simular envío de datos
    setTimeout(() => {
      // Generar número de orden aleatorio
      const newOrderNumber = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
      setOrderNumber(newOrderNumber);
      setOrderCompleted(true);
      clearCart();
      setIsSubmitting(false);
    }, 2000);
  };

  if (orderCompleted) {
    return (
      <div className="order-success">
        <h2>¡Gracias por tu compra!</h2>
        <p>Tu orden ha sido procesada exitosamente.</p>
        <p>Número de orden: <strong>{orderNumber}</strong></p>
        <p>Te hemos enviado un correo con los detalles de tu compra.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <h2>Datos de Envío</h2>
      
      <div className="form-group">
        <label htmlFor="name">Nombre completo</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Correo electrónico</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="address">Dirección</label>
        <input
          type="text"
          id="address"
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="city">Ciudad</label>
          <input
            type="text"
            id="city"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="postalCode">Código Postal</label>
          <input
            type="text"
            id="postalCode"
            name="postalCode"
            value={formData.postalCode}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="country">País</label>
        <input
          type="text"
          id="country"
          name="country"
          value={formData.country}
          onChange={handleChange}
          required
        />
      </div>

      <button 
        type="submit" 
        className="submit-order-btn"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Procesando...' : 'Confirmar Pedido'}
      </button>
    </form>
  );
}