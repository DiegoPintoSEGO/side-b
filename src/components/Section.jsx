import styles from './Section.module.css';
//Pone el título y recibe el contenido como children.
// tone: "dark" (fondo Obsidian) | "surface" (fondo Surface), como alterna el Figma.
export const Section = ({ id, eyebrow, title, tone = 'dark', children }) => {
  return (
    <section id={id} className={`${styles.section} ${styles[tone]}`}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2>{title}</h2>
      {children}
    </section>
  );
};
