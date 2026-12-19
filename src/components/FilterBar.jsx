import { useId } from 'react';
import styles from './FilterBar.module.css';

// Filtros del catálogo (R6). No guarda estado propio: App es el dueño.
// Recibe los valores elegidos y avisa al padre cuando cambian.
//  genres: lista de géneros · selected / onChanged: género elegido
//  onlyInStock / onOnlyInStockChange: casilla "Solo con stock disponible"
export const FilterBar = ({ genres, selected, onChanged, onlyInStock, onOnlyInStockChange }) => {
  // ids únicos con useId para unir cada label con su control (htmlFor ↔ id).
  const genreId = useId();
  const stockId = useId();

  return (
    <div className={styles.filterBar} role="group" aria-label="Filtros del catálogo de vinilos">
      <div className={styles.selectLabel}>
        <label htmlFor={genreId}>Género:</label>
        <select
          id={genreId}
          className={styles.select}
          value={selected}
          onChange={(event) => onChanged(event.target.value)}
        >
          <option value="todos">Todos los géneros</option>
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.stockToggle}>
        <input
          id={stockId}
          type="checkbox"
          checked={onlyInStock}
          onChange={(event) => onOnlyInStockChange(event.target.checked)}
        />
        <label htmlFor={stockId}>Solo con stock disponible</label>
      </div>
    </div>
  );
};
