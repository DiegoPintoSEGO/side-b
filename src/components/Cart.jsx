import styles from './Cart.module.css';
import { Button } from './Button';
import { formatPrice } from '../utils/formatPrice';

export const Cart = ({ items, subtotal }) => {
  return (
    <aside className={styles.cart}>
      <h3>BATEA DE COMPRAS (CARRITO ACTIVO)</h3>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.id} className={styles.item}>
            <span>{item.quantity}x {item.name}</span>
            <span className={styles.dots} aria-hidden="true"></span>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <p className={styles.summary}>
        <span>Subtotal: {formatPrice(subtotal)}</span>
        <span className={styles.divider} aria-hidden="true">|</span>
        <span>Envío Blindado LP: GRATIS</span>
        <span className={styles.divider} aria-hidden="true">|</span>
        <span>Total: {formatPrice(subtotal)}</span>
      </p>
      <Button>Proceder al Checkout Seguro →</Button>
    </aside>
  );
};
