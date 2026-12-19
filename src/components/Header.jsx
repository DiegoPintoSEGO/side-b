import styles from './Header.module.css';
import { Button } from './Button';
import { SectionFilter } from './SectionFilter';
import { formatPrice } from '../utils/formatPrice';

// Encabezado: logo, navegación, menú de secciones y el contador del carrito.
// cartCount y cartTotal llegan de App (el dueño del carrito): aquí solo se muestran.
export const Header = ({ links, cartCount, cartTotal, sections, selectedSection, onSectionChange }) => {
  return (
    <header className={styles.header}>
      <a href="#inicio" className={styles.logo}>◉ SIDE B</a>

      <nav className={styles.nav}>
        {links.map((link) => (
          <a
            key={link.id}
            href={link.href}
            className={link.active ? styles.active : undefined}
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
        {/* Enlace al carrito: lleva a la sección #carrito */}
        <Button href="#carrito">
          Carrito ({cartCount})
          <span className={styles.desktopOnly}> • {formatPrice(cartTotal)}</span>
        </Button>
      </div>
    </header>
  );
};