import { useId } from 'react';
import styles from './Section.module.css';

// Contenedor reutilizable (R3): pone el título y recibe el contenido como children.
// Se usa 4 veces (Catálogo, Accesorios, Artistas, Eventos).
//  id: el ancla para los enlaces del menú (#catalogo...) · eyebrow: texto pequeño
//  title: el título · tone: "dark" o "surface" (el fondo, como alterna el Figma)
export const Section = ({ id, eyebrow, title, tone = 'dark', children }) => {
  // id del título con useId: único aunque la sección se repita.
  const titleId = useId();

  return (
    <section id={id} className={`${styles.section} ${styles[tone]}`} aria-labelledby={titleId}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 id={titleId}>{title}</h2>
      {children}
    </section>
  );
};