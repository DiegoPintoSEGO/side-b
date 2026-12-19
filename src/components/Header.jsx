import styles from './Header.module.css';
import { Button } from './Button';
import { SectionFilter } from './SectionFilter';
import { formatPrice } from '../utils/formatPrice';

// Encabezado: logo, navegación, menú de secciones y el contador del carrito.
// cartCount y cartTotal llegan de App (el dueño del carrito): aquí solo se muestran.
export const Header = ({ links, cartCount, cartTotal, sections, selectedSection, onSectionChange }) => {
  const cartText = `${cartCount} ${cartCount === 1 ? 'producto' : 'productos'} en el carrito`;

  return (
    <header className={styles.header}>
      <a href="#inicio" className={styles.logo} aria-label="SIDE B, ir al inicio">◉ SIDE B</a>

      <nav className={styles.nav} aria-label="Navegación principal">
        {links.map((link) => (
          <a
            key={link.id}
            href={link.href}
            className={link.active ? styles.active : undefined}
            aria-current={link.active ? 'page' : undefined}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className={styles.actions}>
        <SectionFilter
          sections={sections}
          selected={selectedSection}
          onChanged={onSectionChange}
        />
        {/* Enlace al carrito: su nombre es el texto visible "Carrito (3) • $135.00" */}
        <Button href="#carrito">
          Carrito ({cartCount})
          <span className={styles.desktopOnly}> • {formatPrice(cartTotal)}</span>
        </Button>
      </div>

      {/* Región viva: el lector de pantalla anuncia el cambio sin mover el foco */}
      <p className={styles.srOnly} aria-live="polite">
        {cartText}
      </p>
    </header>
  );
};
