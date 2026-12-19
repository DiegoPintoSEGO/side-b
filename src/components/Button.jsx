import styles from './Button.module.css';

// variant: "primary" (dorado relleno) | "secondary" (borde dorado)
// ariaLabel: nombre accesible cuando el texto visible no basta,
//   por ejemplo en botones repetidos: "Agregar After Hours al carrito".
export const Button = ({ children, variant = 'primary', onClick, disabled = false, ariaLabel }) => {
  return (
    <button
      type="button"
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
};
