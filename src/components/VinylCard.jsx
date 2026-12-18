import { useState } from 'react';
import styles from './VinylCard.module.css';
import { Badge } from './Badge';
import { Button } from './Button';
import { VinylArtwork } from './VinylArtwork';
import { formatPrice } from '../utils/formatPrice';

// Equivalente a <MenuItem> de la heladería, pero para un vinilo.
export const VinylCard = ({ vinyl }) => {
  // Estado: ¿el mouse está encima de la card? (el disco sale de la funda)
  const [isPlaying, setIsPlaying] = useState(false);

  const handleMouseEnter = () => {
    setIsPlaying(true);
  };

  const handleMouseLeave = () => {
    setIsPlaying(false);
  };

  const cardClass = isPlaying ? `${styles.card} ${styles.playing}` : styles.card;

  return (
    <article
      className={cardClass}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className={styles.metaTop}>
        <Badge>{vinyl.highlight}</Badge>
        <Badge variant={vinyl.stock > 0 ? 'mint' : 'gold'}>
          {vinyl.stock > 0 ? `En stock (${vinyl.stock})` : 'Agotado'}
        </Badge>
      </div>

      <VinylArtwork
        title={vinyl.album.title}
        discColor={vinyl.discColor}
        isPlaying={isPlaying}
      />

      <p className={styles.genre}>
        {isPlaying ? '▶ Girando en la tornamesa' : `${vinyl.album.genre} • ${vinyl.album.year}`}
      </p>
      <h3>{vinyl.album.title}</h3>
      <a href="#artistas" className={styles.artist}>por {vinyl.album.artist} ↗</a>
      <p className={styles.format}>{vinyl.format}</p>

      <div className={styles.footer}>
        <p className={styles.price}>{formatPrice(vinyl.price)}</p>
        <Button variant="secondary">Ficha</Button>
        <Button>+ Carrito</Button>
      </div>
    </article>
  );
};