import styles from './Badge.module.css';

// variant:
//  "gold"   → etiquetas generales (borde dorado)
//  "mint"   → stock disponible (verde)
//  "copper" → categorías de accesorios (cobre)
//  "solid"  → fechas de eventos (fondo dorado)
export const Badge = ({ children, variant = 'gold' }) => {
  return (
    <span className={`${styles.badge} ${styles[variant]}`}>{children}</span>
  );
};
