import styles from './AnnouncementBar.module.css';

// Barra de anuncios de la parte superior.
// role="region" + aria-label: queda dentro de una región con nombre (axe: "region").
export const AnnouncementBar = ({ text }) => {
  return (
    <div className={styles.bar} role="region" aria-label="Promociones de la tienda">
      <p>{text}</p>
    </div>
  );
};