import styles from './FilterBar.module.css';
import { Button } from './Button';
import { Badge } from './Badge';

// Igual que StockFilter de la heladería: no guarda estado propio.
// Recibe el valor elegido (selected) y avisa al padre cuando cambia (onChanged).
export const FilterBar = ({ filters, genres, selected, onChanged }) => {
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

      {filters.map((filter) => (
        <Button key={filter.id} variant="secondary">
          {filter.label}: {filter.value} ▾
        </Button>
      ))}
      <Badge variant="mint">✓ Solo con stock disponible</Badge>
    </div>
  );
};