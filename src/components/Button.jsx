import styles from './Button.module.css';

// variant: "primary" (dorado relleno) | "secondary" (borde dorado)
export const Button = ({ children, variant = 'primary', onClick, disabled = false }) => {
  return (
    <button
      type="button"
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
