import styles from './Grid.module.css';

// Contenedor de las cards (3 columnas en desktop, 2 en tablet, 1 en móvil).
export const Grid = ({ children }) => {
  return <div className={styles.grid}>{children}</div>;
};
