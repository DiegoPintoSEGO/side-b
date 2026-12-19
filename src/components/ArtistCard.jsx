import styles from './ArtistCard.module.css';
import { Badge } from './Badge';
import { Button } from './Button';
import { formatPrice } from '../utils/formatPrice';

// Card de un artista con sus discos vinculados en la tienda.
export const ArtistCard = ({ artist }) => {
  return (
    <article className={styles.card}>
      <Badge>{artist.genre} · {artist.listeners}</Badge>
      <h3>{artist.name}</h3>
      <p className={styles.genre}>{artist.genre} • {artist.listeners}</p>
      <p className={styles.description}>{artist.description}</p>

      <div className={styles.records}>
        <p className={styles.recordsTitle}>DISCOS VINCULADOS EN TIENDA:</p>
        {artist.records.map((record) => (
          <p key={record.id} className={styles.record}>
            ◉ {record.title} ({formatPrice(record.price)})
          </p>
        ))}
      </div>

      <div className={styles.actions}>
        <Button href="#catalogo" ariaLabel={`Ver los discos de ${artist.name} en el catálogo`}>
          Ver en Catálogo →
        </Button>
      </div>
    </article>
  );
};