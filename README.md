# SIDE B · Tienda de Vinilos (React + Vite)

Proyecto creado a partir del diseño de Figma "SIDE B", con la misma estructura que el ejemplo de La Heladería.

## Cómo correrlo

```bash
npm install
npm run dev
```

## Estructura

```
src/
├── App.jsx              ← arma la página con los componentes
├── main.jsx
├── index.css            ← estilos globales (design system, se completa en la etapa de estilos)
├── data/sideB.js        ← información inicial (vinilos, accesorios, artistas, eventos, carrito)
├── utils/formatPrice.js ← formato de precios en USD
└── components/          ← cada componente con su .jsx + .module.css
    ├── AnnouncementBar   barra superior de anuncios
    ├── Header            logo, navegación, buscar y carrito
    ├── Hero              portada + vinilo destacado
    ├── Section           título de sección + children (como <Menu>)
    ├── Grid              grilla de cards
    ├── FilterBar         filtros del catálogo
    ├── VinylCard         card de vinilo (como <MenuItem>)
    ├── VinylArtwork      portada + disco
    ├── AccessoryCard     card de accesorio
    ├── ArtistCard        card de artista con discografía
    ├── EventCard         card de sesión de escucha
    ├── Cart              carrito (batea)
    ├── Checkout          finalización de compra
    ├── Button            botón primary / secondary
    ├── Badge             etiqueta gold / mint
    └── Footer
```
