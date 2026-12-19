# SIDE B · Tienda de Vinilos (React + Vite)

Taller colaborativo U2 «De Figma a React» · Programación Interactiva de Componentes Web · ESPE · Equipo 4.

SIDE B es una tienda de vinilos de 180 g, accesorios para cuidar los discos y sesiones de escucha en sala acústica. La app se construyó a partir del diseño de Figma:
https://www.figma.com/design/zLeWv9Vz8kUfQ61jIIt2hj/Sin-t%C3%ADtulo

## Equipo

| Integrante | GitHub | Componentes |
|---|---|---|
| Israel Segovia | @ISRAELSY711 | `VinylCard`, `VinylArtwork`, `Badge` |
| Jhaldry Peñaherrera | @SantyRojas-2005 | `FilterBar`, `SectionFilter` |
| Santiago Nogales | @smnogales-byte | `Header`, `Cart`, `Checkout` |
| Diego Pinto | @DiegoPintoSEGO | `App`, `Section`, `Grid`, `Hero`, `AccessoryCard`, `ArtistCard`, `EventCard`, `AnnouncementBar`, `Footer`, `Button`, datos |

## Cómo correrlo

```bash
npm install
npm run dev     # http://localhost:5173
npm run lint
npm run build
```

## Qué hace

- **Catálogo desde los datos:** 6 vinilos, 3 accesorios, 3 artistas y 3 sesiones de escucha, dibujados con `map` y `key`.
- **Acción principal:** «+ Carrito» agrega el producto. El carrito vive en el estado de `App` y se ve en el contador del `Header` y en `Cart`, donde se puede quitar cada producto.
- **Vistas según los datos:** «Agotado», «Tu carrito está vacío», «Sin resultados» y «Sin cupos».
- **Filtros:** género (`select`) y «Solo con stock disponible» (casilla). La lista visible se calcula en el render.
- **Efectos:** el título de la pestaña muestra la sección y la cantidad de productos en el carrito; el carrito y los cupos de eventos se guardan en `localStorage`.
- **Accesibilidad:** Lighthouse 100 y axe 0 problemas. Se usan `useId` + `htmlFor`/`aria-labelledby`, botones repetidos con nombre propio, `aria-live` y foco visible.

## Estructura

```
src/
├── App.jsx              ← dueño del estado: carrito, filtros, sección visible y cupos
├── main.jsx
├── index.css            ← variables de la marca (colores, tipografía, espaciados)
├── App.css
├── data/
│   ├── sideB.js         ← vinilos, accesorios, artistas, eventos y secciones
│   └── storage.js       ← leer y guardar en localStorage
├── utils/formatPrice.js ← formato de precios en USD
└── components/          ← cada componente con su .jsx + .module.css
    ├── AnnouncementBar   barra superior de promociones
    ├── Header            logo, navegación, menú de secciones y enlace al carrito
    ├── SectionFilter     menú desplegable de secciones
    ├── Hero              portada + vinilo destacado
    ├── Section           título de sección + children
    ├── Grid              grilla de cards
    ├── FilterBar         filtro por género y stock
    ├── VinylCard         card de vinilo
    ├── VinylArtwork      portada + disco que gira
    ├── AccessoryCard     card de accesorio
    ├── ArtistCard        card de artista con su discografía
    ├── EventCard         card de sesión de escucha con cupos
    ├── Cart              carrito de compras
    ├── Checkout          pasos y confirmación del pedido
    ├── Button            botón o enlace (primary / secondary)
    ├── Badge             etiqueta gold / mint
    └── Footer
```

El mapa del diseño y la revisión con los 8 criterios están en [`MAPA_FIGMA.md`](./MAPA_FIGMA.md).
