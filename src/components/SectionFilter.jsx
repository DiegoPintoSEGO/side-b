import styles from './SectionFilter.module.css';

// Igual que StockFilter de la heladería: no guarda estado propio.
// Recibe la sección elegida (selected) y avisa al padre cuando cambia (onChanged).
export const SectionFilter = ({ sections, selected, onChanged }) => {
  return (
    <label className={styles.filter}>
      <span className={styles.srOnly}>Ver sección</span>
      <select
        className={styles.select}
        value={selected}
        onChange={(event) => onChanged(event.target.value)}
      >
        <option value="todas">Todas las secciones</option>
        {sections.map((section) => (
          <option key={section.id} value={section.id}>
            {section.label}
          </option>
        ))}
      </select>
    </label>
  );
};