import { useState, useEffect } from 'react';

import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Section } from './components/Section';
import { Grid } from './components/Grid';
import { FilterBar } from './components/FilterBar';
import { VinylCard } from './components/VinylCard';
import { AccessoryCard } from './components/AccessoryCard';
import { ArtistCard } from './components/ArtistCard';
import { EventCard } from './components/EventCard';
import { Cart } from './components/Cart';
import { Checkout } from './components/Checkout';
import { Footer } from './components/Footer';
import './App.css';
import {
  announcement,
  navLinks,
  hero,
  filters,
  vinyls,
  accessories,
  artists,
  events,
  checkoutSteps,
  sections,
} from './data/sideB';
import { loadEventSpots, saveEventSpots, loadCart, saveCart } from './data/storage';

const featuredVinyl = vinyls.find((vinyl) => vinyl.id === hero.featuredVinylId);

// Lista de géneros sin repetir, sacada de los vinilos (para las opciones del select).
const genres = [...new Set(vinyls.map((vinyl) => vinyl.album.genre))];

// Cupos iniciales de cada evento: { 1: 12, 2: 9, 3: 18 }
const initialEventSpots = Object.fromEntries(events.map((event) => [event.id, event.spots]));

// Nombre con el que un producto aparece en el carrito.
// Los vinilos tienen título y artista; los accesorios tienen "name".
const getCartName = (product) =>
  product.album ? `${product.album.title} · ${product.album.artist}` : product.name;

// App es el DUEÑO de los datos compartidos: el carrito, los filtros,
// la sección visible y los cupos de eventos. Los hijos los reciben por props
// y avisan con props de evento (onAddToCart, onReserve, onChanged...).
export const App = () => {
  // ===== Carrito · acción principal del negocio (R4) =====
  // El inicializador lee localStorage una sola vez, al cargar (R7).
  const [cart, setCart] = useState(() => loadCart([]));

  // Efecto: cada vez que cambia el carrito, se guarda en localStorage (R7).
  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  // Agrega un producto al carrito SIN mutar: crea un arreglo nuevo.
  // Si ya estaba, sube su cantidad; si no, lo agrega con cantidad 1.
  const handleAddToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      );
    } else {
      setCart([
        ...cart,
        { id: product.id, name: getCartName(product), price: product.price, quantity: 1 },
      ]);
    }
  };

  // Quita un producto del carrito (filter también devuelve un arreglo nuevo).
  const handleRemoveFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Totales: se CALCULAN en cada render a partir del carrito (no se guardan en otro state).
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  // ===== Filtros del catálogo (R6) =====
  const [selectedGenre, setSelectedGenre] = useState('todos');
  const [onlyInStock, setOnlyInStock] = useState(false);

  // La lista visible se calcula en el render con filter (no se guarda en otro state).
  const visibleVinyls = vinyls
    .filter((vinyl) => selectedGenre === 'todos' || vinyl.album.genre === selectedGenre)
    .filter((vinyl) => !onlyInStock || vinyl.stock > 0);

  // ===== Menú de secciones =====
  const [selectedSection, setSelectedSection] = useState('todas');

  const showAll = selectedSection === 'todas';
  const isVisible = (sectionId) => showAll || selectedSection === sectionId;

  // Efecto: el título de la pestaña muestra la sección y cuántos productos hay en el carrito (R7).
  useEffect(() => {
    const section = sections.find((item) => item.id === selectedSection);
    const sectionName = section ? section.label : 'Tienda de Vinilos';
    document.title = `SIDE B · ${sectionName} · ${cartCount} en tu carrito`;
  }, [selectedSection, cartCount]);

  // ===== Sesiones de escucha (cupos) =====
  const [eventSpots, setEventSpots] = useState(() => loadEventSpots(initialEventSpots));

  useEffect(() => {
    saveEventSpots(eventSpots);
  }, [eventSpots]);

  // Igual que handleSoldOut de la heladería: actualiza solo el evento que cambió.
  const handleReserve = (id) => {
    setEventSpots({
      ...eventSpots,
      [id]: eventSpots[id] - 1,
    });
  };

  return (
    <>
      <AnnouncementBar text={announcement} />
      <Header
        links={navLinks}
        cartCount={cartCount}
        cartTotal={cartSubtotal}
        sections={sections}
        selectedSection={selectedSection}
        onSectionChange={setSelectedSection}
      />

      <main>
        <Hero hero={hero} featuredVinyl={featuredVinyl} onAddToCart={handleAddToCart} />
        
        {isVisible('catalogo') && (
          <Section id="catalogo" eyebrow="01 / TIENDA & CATÁLOGO DE PRODUCTOS" title="Catálogo de Discos de Vinilo">
            <FilterBar
              filters={filters}
              genres={genres}
              selected={selectedGenre}
              onChanged={setSelectedGenre}
              onlyInStock={onlyInStock}
              onOnlyInStockChange={setOnlyInStock}
            />
            <Grid>
              {visibleVinyls.map((vinyl) => (
                <VinylCard key={vinyl.id} vinyl={vinyl} onAddToCart={handleAddToCart} />
              ))}
            </Grid>

            {/* Vista condicional (R5): se usa una comparación, así nunca queda un 0 suelto */}
            {visibleVinyls.length === 0 && (
              <p className="emptyMessage">Sin resultados: no hay vinilos con esos filtros.</p>
            )}
          </Section>
        )}

        {isVisible('accesorios') && (
          <Section id="accesorios" tone="surface" eyebrow="02 / PRESERVACIÓN ACÚSTICA & TORNAMESAS" title="Accesorios y Cuidado de Vinilos">
            <Grid>
              {accessories.map((accessory) => (
                <AccessoryCard key={accessory.id} accessory={accessory} onAddToCart={handleAddToCart} />
              ))}
            </Grid>
          </Section>
        )}

        {isVisible('artistas') && (
          <Section id="artistas" eyebrow="03 / CULTURA MUSICAL & ARTISTAS DESTACADOS" title="Artistas Destacados y su Discografía en Side B">
            <Grid>
              {artists.map((artist) => (
                <ArtistCard key={artist.id} artist={artist} />
              ))}
            </Grid>
          </Section>
        )}

        {isVisible('eventos') && (
          <Section id="eventos" tone="surface" eyebrow="04 / COMUNIDAD & SALA ACÚSTICA SIDE B" title="Sesiones de Escucha en Vinilo">
            <Grid>
              {events.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  spots={eventSpots[event.id]}
                  onReserve={handleReserve}
                />
              ))}
            </Grid>
          </Section>
        )}

        <section id="carrito" className="checkoutArea" aria-label="Carrito de compras y checkout">
          <Cart items={cart} subtotal={cartSubtotal} onRemove={handleRemoveFromCart} />
          <Checkout steps={checkoutSteps} total={cartSubtotal} />
        </section>
      </main>

      <Footer />
    </>
  );
};
