import { useId, useState } from 'react';
import styles from './VinylCard.module.css';
import { Badge } from './Badge';
import { Button } from './Button';
import { VinylArtwork } from './VinylArtwork';
import { formatPrice } from '../utils/formatPrice';

// Card de un vinilo del catálogo (se repite 6 veces con props distintas).
// vinyl: los datos del disco · onAddToCart: avisa a App que se agregó al carrito.
export const VinylCard = ({ vinyl, onAddToCart }) => {
  // Estado LOCAL (solo le importa a esta card): ¿el disco está girando?
  const [isPlaying, setIsPlaying] = useState(false);

  // id único por card (la card se repite, así que no se escribe a mano).
  const titleId = useId();

  const isSoldOut = vinyl.stock === 0;
  const albumName = `${vinyl.album.title} de ${vinyl.album.artist}`;

  const handleMouseEnter = () => {
    setIsPlaying(true);
  };

  const handleMouseLeave = () => {
    setIsPlaying(false);
  };

  // Con teclado: el disco también gira cuando el foco entra a la card...
  const handleFocus = () => {
    setIsPlaying(true);
  };

  // ...y se detiene solo cuando el foco sale de la card (no al pasar entre sus botones).
  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsPlaying(false);
    }
  };

  // Acción principal (R4): el hijo AVISA al padre con la prop de evento.
  const handleAddToCart = () => {
    onAddToCart(vinyl);
  };

  const cardClass = isPlaying ? `${styles.card} ${styles.playing}` : styles.card;

  return (
    <article
      className={cardClass}
      aria-labelledby={titleId}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <div className={styles.metaTop}>
        <Badge>{vinyl.highlight}</Badge>
        <Badge variant={isSoldOut ? 'gold' : 'mint'}>
          {isSoldOut ? 'Agotado' : `En stock (${vinyl.stock})`}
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
      <h3 id={titleId}>{vinyl.album.title}</h3>
      <a href="#artistas" className={styles.artist}>por {vinyl.album.artist} ↗</a>
      <p className={styles.format}>{vinyl.format}</p>

      <div className={styles.footer}>
        <p className={styles.price}>{formatPrice(vinyl.price)}</p>
        <Button
          onClick={handleAddToCart}
          disabled={isSoldOut}
          ariaLabel={isSoldOut ? `${albumName}: agotado` : `Agregar ${albumName} al carrito`}
        >
          {isSoldOut ? 'Agotado' : '+ Carrito'}
        </Button>
      </div>
    </article>
  );
};
