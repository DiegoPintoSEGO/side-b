import styles from './Cart.module.css';
import { Button } from './Button';
import { formatPrice } from '../utils/formatPrice';

// Carrito de compras. Los productos llegan de App (items) y para quitar uno
// el carrito AVISA al padre con onRemove(id): App es quien cambia el state.
export const Cart = ({ items, subtotal, onRemove }) => {
  const isEmpty = items.length === 0;

  return (
    <aside className={styles.cart}>
      <h3>CARRITO DE COMPRAS</h3>

      {/* Vista condicional (R5): mensaje si está vacío, la lista si tiene productos */}
      {isEmpty ? (
        <p className={styles.empty}>
          Tu carrito está vacío. Agrega un vinilo con «+ Carrito».
        </p>
      ) : (
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.id} className={styles.item}>
              <span>{item.quantity}x {item.name}</span>
              <span className={styles.dots} aria-hidden="true"></span>
              <span>{formatPrice(item.price * item.quantity)}</span>
              <Button variant="secondary" onClick={() => onRemove(item.id)}>
                Quitar
              </Button>
            </li>
          ))}
        </ul>
      )}

      <p className={styles.summary}>
        <span>Subtotal: {formatPrice(subtotal)}</span>
        <span className={styles.divider} aria-hidden="true">|</span>
        <span>Envío Blindado LP: GRATIS</span>
        <span className={styles.divider} aria-hidden="true">|</span>
        <span>Total: {formatPrice(subtotal)}</span>
      </p>

      {!isEmpty && <Button href="#checkout">Proceder al Checkout Seguro →</Button>}
    </aside>
  );
};