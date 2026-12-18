import styles from './Header.module.css';
import { Button } from './Button';
import { SectionFilter } from './SectionFilter';
import { formatPrice } from '../utils/formatPrice';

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
        <Button>
          <span className={styles.desktopOnly}>Batea / </span>
          Carrito ({cartCount})
          <span className={styles.desktopOnly}> • {formatPrice(cartTotal)}</span>
        </Button>
        <button type="button" className={styles.menuButton} aria-label="Abrir menú">☰</button>
      </div>
    </header>
  );
};