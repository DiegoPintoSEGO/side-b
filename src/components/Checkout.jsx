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
      <h3>FINALIZACIÓN DE COMPRA (CHECKOUT)</h3>
      <ul className={styles.steps}>
        {steps.map((step) => (
          <li key={step.id}>• {step.text}</li>
        ))}
      </ul>

      <Button onClick={handleConfirm} disabled={isEmpty}>
        Confirmar y Pagar Pedido ({formatPrice(total)})
      </Button>

      {isConfirmed && !isEmpty && (
        <p className={styles.confirmation}>
          ¡Pedido confirmado! (demostración: no se realiza ningún pago).
        </p>
      )}
    </div>
  );
};