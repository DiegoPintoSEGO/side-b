import styles from './Hero.module.css';
import { Badge } from './Badge';
import { Button } from './Button';
import { VinylArtwork } from './VinylArtwork';
import { formatPrice } from '../utils/formatPrice';

// Portada. hero: textos · featuredVinyl: vinilo destacado ·
// onAddToCart: avisa a App que se agregó el destacado al carrito.
export const Hero = ({ hero, featuredVinyl, onAddToCart }) => {
  const handleAddFeatured = () => {
    onAddToCart(featuredVinyl);
  };

  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.copy}>
        <Badge>{hero.badge}</Badge>
        <h1>{hero.title}</h1>
        <p>{hero.description}</p>
        <div className={styles.ctas}>
          <Button href="#catalogo">{hero.primaryCta}</Button>
          <Button variant="secondary" href="#accesorios">{hero.secondaryCta}</Button>
        </div>
      </div>

      <aside className={styles.featured}>
        <VinylArtwork title={featuredVinyl.album.title} size="small" discColor={featuredVinyl.discColor} />
        <p className={styles.featuredLabel}>{hero.featuredLabel}</p>
        <h2>{featuredVinyl.album.title} · {featuredVinyl.album.artist}</h2>
        <Button
          onClick={handleAddFeatured}
          ariaLabel={`+ Agregar al carrito (${formatPrice(featuredVinyl.price)}): ${featuredVinyl.album.title} de ${featuredVinyl.album.artist}`}
        >
          + Agregar al carrito ({formatPrice(featuredVinyl.price)})
        </Button>
      </aside>
    </section>
  );
};