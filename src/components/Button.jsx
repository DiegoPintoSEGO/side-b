import styles from './Button.module.css';

// variant: "primary" (dorado relleno) | "secondary" (borde dorado)
// ariaLabel: nombre accesible cuando el texto visible no basta,
//   por ejemplo en botones repetidos: "Agregar After Hours al carrito".
// href: si se pasa, se dibuja un ENLACE (<a>) con el mismo estilo,
//   para lo que lleva a otra parte de la página (por ejemplo "#catalogo").
export const Button = ({ children, variant = 'primary', onClick, disabled = false, ariaLabel, href }) => {
  const className = `${styles.button} ${styles[variant]}`;

  if (href) {
    return (
      <a className={className} href={href} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
};
