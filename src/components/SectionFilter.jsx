import { useId } from 'react';
import styles from './SectionFilter.module.css';

// Menú del encabezado para ver una sección o todas. No guarda estado propio:
// recibe la sección elegida (selected) y avisa al padre cuando cambia (onChanged).
export const SectionFilter = ({ sections, selected, onChanged }) => {
  // id único con useId para unir el label con el select (htmlFor ↔ id).
  const selectId = useId();

  return (
    <label htmlFor={selectId} className={styles.filter}>
      <span className={styles.srOnly}>Ver sección</span>
      <select
        id={selectId}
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
