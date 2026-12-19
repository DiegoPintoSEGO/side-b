import styles from './EventCard.module.css';
import { Badge } from './Badge';
import { Button } from './Button';
import { formatPrice } from '../utils/formatPrice';

// Card de una sesión de escucha. Los cupos vienen de App (que los guarda en localStorage).
// spots: cupos que quedan · onReserve: avisa a App que se reservó una entrada.
export const EventCard = ({ event, spots, onReserve }) => {
  const isSoldOut = spots === 0;

  const handleReserve = () => {
    if (isSoldOut) return;
    onReserve(event.id);
  };

  const cardClass = isSoldOut ? `${styles.card} ${styles.soldOut}` : styles.card;
  const priceClass = `${styles.price} ${isSoldOut ? styles.outOfStock : ''}`;

  return (
    <article className={cardClass}>
      <div className={styles.badges}>
        <Badge>{event.type}</Badge>
        <Badge variant="solid">{event.date}</Badge>
      </div>
      <h3>{event.title}</h3>
      <p className={styles.info}>
        <span>🕒 {event.schedule}</span>
        <span className={styles.divider} aria-hidden="true">|</span>
        <span>📍 {event.place}</span>
      </p>
      <p className={styles.description}>{event.description}</p>

      <div className={styles.footer}>
        <p className={priceClass}>
          {formatPrice(event.price)} ({isSoldOut ? 'Agotado' : `${spots} cupos disponibles`})
        </p>
        <Button
          onClick={handleReserve}
          disabled={isSoldOut}
          ariaLabel={isSoldOut ? `Sin cupos: ${event.title}` : `Comprar / Reservar Entrada: ${event.title}`}
        >
          {isSoldOut ? 'Sin cupos' : 'Comprar / Reservar Entrada'}
        </Button>
      </div>
    </article>
  );
};