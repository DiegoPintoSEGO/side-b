import styles from './FilterBar.module.css';

// Filtros del catálogo (R6). No guarda estado propio: App es el dueño.
// Recibe los valores elegidos y avisa al padre cuando cambian.
//  genres: lista de géneros · selected / onChanged: género elegido
//  onlyInStock / onOnlyInStockChange: casilla "Solo con stock disponible"
export const FilterBar = ({ genres, selected, onChanged, onlyInStock, onOnlyInStockChange }) => {
  return (
    <div className={styles.filterBar}>
      <label className={styles.selectLabel}>
        Género:
        <select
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
      </label>

      <label className={styles.stockToggle}>
        <input
          type="checkbox"
          checked={onlyInStock}
          onChange={(event) => onOnlyInStockChange(event.target.checked)}
        />
        Solo con stock disponible
      </label>
    </div>
  );
};
