import styles from './AccessoryCard.module.css';
import { Badge } from './Badge';
import { Button } from './Button';
import { formatPrice } from '../utils/formatPrice';

// Card de un accesorio (se repite con props distintas).
// accessory: los datos · onAddToCart: avisa a App que se agregó al carrito.
export const AccessoryCard = ({ accessory, onAddToCart }) => {
  const handleAddToCart = () => {
    onAddToCart(accessory);
  };

  return (
    <article className={styles.card}>
      <Badge variant="copper">{accessory.category} • Stock ({accessory.stock})</Badge>
      <h3>{accessory.name}</h3>
      <p className={styles.description}>{accessory.description}</p>

      <div className={styles.footer}>
        <p className={styles.price}>{formatPrice(accessory.price)}</p>
        <Button onClick={handleAddToCart} ariaLabel={`Agregar ${accessory.name} al carrito`}>
          + Agregar
        </Button>
      </div>
    </article>
  );
};