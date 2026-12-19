import { useState } from 'react';
import styles from './Checkout.module.css';
import { Button } from './Button';
import { formatPrice } from '../utils/formatPrice';

// Finalización de compra. total llega de App.
// No hay pagos reales: al confirmar solo se muestra un mensaje.
export const Checkout = ({ steps, total }) => {
  // Estado LOCAL: solo le importa a este componente (¿ya se confirmó?).
  const [isConfirmed, setIsConfirmed] = useState(false);

  const isEmpty = total === 0;

  const handleConfirm = () => {
    setIsConfirmed(true);
  };

  return (
    <div id="checkout" className={styles.checkout}>
      <h2>FINALIZACIÓN DE COMPRA (CHECKOUT)</h2>
      <ul className={styles.steps}>
        {steps.map((step) => (
          <li key={step.id}>• {step.text}</li>
        ))}
      </ul>

      <Button onClick={handleConfirm} disabled={isEmpty}>
        Confirmar y Pagar Pedido ({formatPrice(total)})
      </Button>

      {/* role="status": el mensaje se anuncia al aparecer */}
      <p className={styles.confirmation} role="status">
        {isConfirmed && !isEmpty ? '¡Pedido confirmado! (demostración: no se realiza ningún pago).' : ''}
      </p>
    </div>
  );
};
