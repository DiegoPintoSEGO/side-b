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
  cartItems,
  checkoutSteps,
  sections,
} from './data/sideB';
import { loadEventSpots, saveEventSpots } from './data/storage';

// Totales calculados a partir del carrito (así el header y el checkout siempre coinciden).
const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
const cartSubtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

const featuredVinyl = vinyls.find((vinyl) => vinyl.id === hero.featuredVinylId);

// Lista de géneros sin repetir, sacada de los vinilos (para las opciones del select).
const genres = [...new Set(vinyls.map((vinyl) => vinyl.album.genre))];

// Cupos iniciales de cada evento: { 1: 12, 2: 9, 3: 18 }
const initialEventSpots = Object.fromEntries(events.map((event) => [event.id, event.spots]));

export const App = () => {
  // Estado del filtro: "todos" o el nombre del género elegido.
  const [selectedGenre, setSelectedGenre] = useState('todos');

  // Estado del menú de secciones: "todas" o el id de una sección.
  const [selectedSection, setSelectedSection] = useState('todas');

  const showAll = selectedSection === 'todas';
  const isVisible = (sectionId) => showAll || selectedSection === sectionId;

  // Efecto: cada vez que cambia la sección elegida, cambia el título de la pestaña.
  useEffect(() => {
    const section = sections.find((item) => item.id === selectedSection);
    document.title = section ? `${section.label} · SIDE B` : 'SIDE B · Tienda de Vinilos';
  }, [selectedSection]);

  // Estado de los cupos de las sesiones de escucha.
  // La función dentro de useState se ejecuta solo una vez: lee localStorage al cargar.
  const [eventSpots, setEventSpots] = useState(() => loadEventSpots(initialEventSpots));

  // Efecto: cada vez que cambian los cupos, se guardan en localStorage.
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

  const visibleVinyls =
    selectedGenre === 'todos'
      ? vinyls
      : vinyls.filter((vinyl) => vinyl.album.genre === selectedGenre);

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
        <Hero hero={hero} featuredVinyl={featuredVinyl} />

        {isVisible('catalogo') && (
          <Section id="catalogo" eyebrow="01 / TIENDA & CATÁLOGO DE PRODUCTOS" title="Catálogo de Discos de Vinilo">
            <FilterBar
              filters={filters}
              genres={genres}
              selected={selectedGenre}
              onChanged={setSelectedGenre}
            />
            <Grid>
              {visibleVinyls.map((vinyl) => (
                <VinylCard key={vinyl.id} vinyl={vinyl} />
              ))}
            </Grid>

            {visibleVinyls.length === 0 && (
              <p className="emptyMessage">No hay vinilos de este género</p>
            )}
          </Section>
        )}

        {isVisible('accesorios') && (
          <Section id="accesorios" tone="surface" eyebrow="02 / PRESERVACIÓN ACÚSTICA & TORNAMESAS" title="Accesorios y Cuidado de Vinilos">
            <Grid>
              {accessories.map((accessory) => (
                <AccessoryCard key={accessory.id} accessory={accessory} />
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

        <section id="carrito" className="checkoutArea">
          <Cart items={cartItems} subtotal={cartSubtotal} />
          <Checkout steps={checkoutSteps} total={cartSubtotal} />
        </section>
      </main>

      <Footer />
    </>
  );
};