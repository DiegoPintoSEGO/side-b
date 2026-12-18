import styles from './AccessoryCard.module.css';
import { Badge } from './Badge';
import { Button } from './Button';
import { formatPrice } from '../utils/formatPrice';

export const AccessoryCard = ({ accessory }) => {
  return (
    <article className={styles.card}>
      <Badge variant="copper">{accessory.category} • Stock ({accessory.stock})</Badge>
      <h3>{accessory.name}</h3>
      <p className={styles.description}>{accessory.description}</p>

      <div className={styles.footer}>
        <p className={styles.price}>{formatPrice(accessory.price)}</p>
        <Button variant="secondary">Especificaciones</Button>
        <Button>+ Agregar</Button>
      </div>
    </article>
  );
};
