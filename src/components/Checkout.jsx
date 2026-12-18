import styles from './Checkout.module.css';
import { Button } from './Button';
import { formatPrice } from '../utils/formatPrice';

export const Checkout = ({ steps, total }) => {
  return (
    <div className={styles.checkout}>
      <h3>FINALIZACIÓN DE COMPRA (CHECKOUT)</h3>
      <ul className={styles.steps}>
        {steps.map((step) => (
          <li key={step.id}>• {step.text}</li>
        ))}
      </ul>
      <Button>Confirmar y Pagar Pedido ({formatPrice(total)})</Button>
    </div>
  );
};
