import styles from './Hero.module.css';
import { Badge } from './Badge';
import { Button } from './Button';
import { VinylArtwork } from './VinylArtwork';
import { formatPrice } from '../utils/formatPrice';

export const Hero = ({ hero, featuredVinyl }) => {
  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.copy}>
        <Badge>{hero.badge}</Badge>
        <h1>{hero.title}</h1>
        <p>{hero.description}</p>
        <div className={styles.ctas}>
          <Button>{hero.primaryCta}</Button>
          <Button variant="secondary">{hero.secondaryCta}</Button>
        </div>
      </div>

      <aside className={styles.featured}>
        <VinylArtwork title={featuredVinyl.album.title} size="small" discColor={featuredVinyl.discColor} />
        <p className={styles.featuredLabel}>{hero.featuredLabel}</p>
        <h3>{featuredVinyl.album.title} · {featuredVinyl.album.artist}</h3>
        <Button>▶ Probar en Tornamesa ({formatPrice(featuredVinyl.price)})</Button>
      </aside>
    </section>
  );
};
