import styles from './VinylArtwork.module.css';

// Portada + disco que asoma por detrás. En Figma son formas (no imágenes),
// así que se dibujan con CSS.
// size: "large" (cards del catálogo) | "small" (destacado del hero)
// discColor: color del disco, se pasa al CSS como variable (--disc-color)
// isPlaying: true cuando el disco sale completo de la funda y gira
export const VinylArtwork = ({ title, size = 'large', discColor, isPlaying = false }) => {
  const artworkClass = `${styles.artwork} ${styles[size]} ${isPlaying ? styles.playing : ''}`;

  return (
    <div
      className={artworkClass}
      style={discColor ? { '--disc-color': discColor } : undefined}
      role="img"
      aria-label={`Vinilo ${title}`}
    >
      <div className={styles.disc}>
        <div className={styles.label}></div>
      </div>
      <div className={styles.sleeve}>
        <span className={styles.edition}>180G AUDIOPHILE EDITION</span>
      </div>
    </div>
  );
};