# Mapa del diseño: de Figma a React

Equipo: 4 · Emprendimiento: SIDE B (tienda de vinilos) · Figma: https://www.figma.com/design/zLeWv9Vz8kUfQ61jIIt2hj/Sin-t%C3%ADtulo

Va en la raíz del repositorio. Se llena **antes de programar** y se actualiza al terminar.

## 1. Pantalla

| Frame de Figma | Componente raíz | Qué ve el cliente (2 líneas) |
|---|---|---|
| `01 • Desktop (1440px) — SIDE B Tienda Completa` | `App` | La tienda completa: catálogo de vinilos con filtros, accesorios, artistas y sesiones de escucha. Agrega discos a su carrito y ve el total en el encabezado y en el resumen. |
| `02 • Tablet (768px)` y `03 • Mobile (390px)` | `App` (mismo componente) | La misma pantalla adaptada: grilla de 2 columnas en tablet y de 1 columna en el teléfono. |

## 2. Componentes

Una fila por componente de React. Lo que se repite en Figma (◇ componente con instancias) es un solo componente.

| Componente de Figma (capa) | Componente de React | Props (nombre: tipo) | ¿`children`? | ¿Se repite? | Dueño (integrante) |
|---|---|---|---|---|---|
| `Card Vinilo / …` | `VinylCard` | `vinyl: object`, `onAddToCart: function` | No | Sí (6 vinilos) | Israel Segovia |
| `Artwork + Disco Vinilo` | `VinylArtwork` | `title: string`, `size: string`, `discColor: string`, `isPlaying: boolean` | No | Sí | Israel Segovia |
| `Badge / …` | `Badge` | `variant: string` | Sí (el texto) | Sí | Israel Segovia |
| `Barra de Filtros Interactiva` | `FilterBar` | `genres: array`, `selected: string`, `onChanged: function`, `onlyInStock: boolean`, `onOnlyInStockChange: function` | No | No | Jhaldry Peñaherrera |
| (menú del encabezado) | `SectionFilter` | `sections: array`, `selected: string`, `onChanged: function` | No | No | Jhaldry Peñaherrera |
| `Header Navigation` | `Header` | `links: array`, `cartCount: number`, `cartTotal: number`, `sections: array`, `selectedSection: string`, `onSectionChange: function` | No | No | Santiago Nogales |
| `Componente Carrito (Drawer)` | `Cart` | `items: array`, `subtotal: number`, `onRemove: function` | No | No | Santiago Nogales |
| `Formulario de Checkout y Pago` | `Checkout` | `steps: array`, `total: number` | No | No | Santiago Nogales |
| `Sección 1…4` (título + contenido) | `Section` | `id: string`, `eyebrow: string`, `title: string`, `tone: string` | Sí | Sí (4 usos) | Diego Pinto |
| `Grid de …` | `Grid` | — | Sí | Sí (4 usos) | Diego Pinto |
| `Card Evento / …` | `EventCard` | `event: object`, `spots: number`, `onReserve: function` | No | Sí (3 eventos) | Diego Pinto |
| `Card Accesorio / …` | `AccessoryCard` | `accessory: object`, `onAddToCart: function` | No | Sí (3 accesorios) | Diego Pinto |
| `Card Artista / …` | `ArtistCard` | `artist: object` | No | Sí (3 artistas) | Diego Pinto |
| `Hero Section — Cultura del Vinilo` | `Hero` | `hero: object`, `featuredVinyl: object`, `onAddToCart: function` | No | No | Diego Pinto |
| `Top Announcement Ticker` | `AnnouncementBar` | `text: string` | No | No | Diego Pinto |
| (pie de página) | `Footer` | — | No | No | Diego Pinto |
| `Button / …` | `Button` | `variant: string`, `onClick: function`, `disabled: boolean`, `ariaLabel: string`, `href: string` | Sí (el texto) | Sí | Diego Pinto |

## 3. Datos y acción principal

| Pregunta | Respuesta |
|---|---|
| ¿Qué ofrece el emprendimiento y en qué archivo de `src/data/` están esos datos? (R1, R3) | Vinilos de 180 g, accesorios para su cuidado y sesiones de escucha. Todo está en `src/data/sideB.js` (`vinyls` con 6 discos, `accessories`, `artists`, `events`). |
| ¿Qué campo de cada elemento es su `key`? (no el índice) | `id`: `'vinilo-1'`…`'vinilo-6'`, `'acc-1'`…`'acc-3'`, y el `id` numérico de artistas y eventos. |
| ¿Cuál es la acción principal del negocio? (el botón, R4) | «+ Carrito» en cada `VinylCard` (y «+ Agregar» en cada `AccessoryCard`): agrega el producto al carrito. |
| ¿Qué cambia en la pantalla después y quién es el dueño de ese dato? | Sube el contador y el total del `Header` y aparece la línea en `Cart`. El dueño es `App` (`const [cart, setCart] = useState(...)`). |
| ¿Qué prop de evento sube el aviso (`onAlgo`) y qué otro componente muestra el resultado? | `onAddToCart` (en `App` se llama `handleAddToCart`). Lo muestran `Header` (contador, con `aria-live`) y `Cart` (el carrito). |
| ¿Qué parte cambia según los datos (agotado, vacío, sin resultados…)? (R5) | «Agotado» en un vinilo sin stock, «Tu carrito está vacío» en `Cart` y «Sin resultados» en el catálogo filtrado. |
| ¿Cómo se filtra la lista y con qué control (`aria-pressed`, `select`, `input`)? (R6) | `select` de género con su `label` (`useId` + `htmlFor`) y una casilla «Solo con stock». La lista visible se calcula en el render con `filter`. |
| ¿Qué efecto tiene la app, cuáles son sus dependencias y si lleva limpieza? (R7) | 1) `document.title` = «SIDE B · sección · N en tu carrito», dependencias `[selectedSection, cartCount]`. 2) Guardar el carrito en localStorage, dependencia `[cart]`, leída con el inicializador de `useState`. No dejan nada en marcha, así que no necesitan limpieza. |

## 4. Estilos de la marca (R2)

| Pregunta | Respuesta |
|---|---|
| Colores, tipografías y espaciados de la marca (variable CSS → valor) | `--obsidian: #0c0c0f` · `--surface: #141419` · `--elevated: #1c1c23` · `--brass-gold: #e5a93c` · `--warm-copper: #d46a4c` · `--cream-paper: #f5f0e6` · `--stock-mint: #34d399` · `--text-muted: #b5afa4` · `--text-dim: #9a958b` · `--sans: 'Inter'` · `--page-x: 60px / 32px / 20px` · `--gap: 24px / 20px / 18px` (en `src/index.css`) |
| Qué Auto layout pasa a `flex` y cuál a `grid` | Grillas de cards → `grid` (3 / 2 / 1 columnas en `Grid.module.css`). Header, barra de filtros, badges, botones y el interior de cada card → `flex`. |
| Módulo de cada componente y sus clases (por ejemplo `ProductCard.module.css` → `.card`, usado como `className={styles.card}`) | `VinylCard.module.css` → `.card`, `.footer`, `.price` · `Header.module.css` → `.header`, `.nav`, `.actions` · `Cart.module.css` → `.cart`, `.item` · `FilterBar.module.css` → `.filterBar` · `Section.module.css` → `.section`, `.eyebrow` · `EventCard.module.css` → `.card`, `.soldOut` (uno por componente, con `className={styles.…}`). |
| Contraste del texto principal (DevTools) | Texto `--cream-paper` sobre `--surface`: 16,2:1. Texto secundario `--text-muted`: 8,4:1. `--text-dim` pasó de `#7e7970` (3,9:1 sobre `--elevated`, no cumplía) a `#9a958b` (5,7:1). Botón dorado: 9,4:1. |

## 5. Revisión con los 8 criterios (al terminar la parte A)

Cada integrante revisa **sus** componentes. «Antes» es lo que tenían (cópienlo literal), «Después» la corrección y el commit.

| # | Criterio | Componente | Antes | Después (commit) |
|---|---|---|---|---|
| 1 | Nombres: PascalCase del negocio, no el nombre de la capa (`Frame23`) | Todos | Nombres del negocio desde el inicio (`VinylCard`, `EventCard`…) | Sin cambios |
| 2 | Props: el nombre del dato o un objeto | `FilterBar` | `filters` con datos de botones «Década» y «Ordenar» que no hacían nada | Props `onlyInStock` y `onOnlyInStockChange`; botones quitados ([`85add9c`](https://github.com/DiegoPintoSEGO/side-b/commit/85add9c)) y datos `filters` borrados de `sideB.js` ([`5b37933`](https://github.com/DiegoPintoSEGO/side-b/commit/5b37933)) |
| 3 | Pureza: los datos llegan por props | `Cart` | `cartItems` fijo en `sideB.js` (el carrito no cambiaba) | Carrito en el state de `App` → llega por `items` ([`15d192c`](https://github.com/DiegoPintoSEGO/side-b/commit/15d192c)) |
| 4 | Contenedores y listas: `children`; listas con `map` y `key` estable | `Section` | `<section id={id}>` con `id` escrito a mano y sin relación con su `h2` | `<section id={id} aria-labelledby={titleId}>` con `titleId = useId()` en el `h2`; el contenido llega por `children` ([`d4ad87a`](https://github.com/DiegoPintoSEGO/side-b/commit/d4ad87a)) |
| 5 | Semántica: `header`, `main`, `section`, `article`, `button` | `FilterBar` | Badge «✓ Solo con stock disponible» que parecía control pero era un `span` | `<input type="checkbox">` con su `<label htmlFor>` ([`85add9c`](https://github.com/DiegoPintoSEGO/side-b/commit/85add9c), [`f8cba9e`](https://github.com/DiegoPintoSEGO/side-b/commit/f8cba9e)) |
| 6 | ARIA e imágenes: `alt`, nombre accesible, `id` con `useId`, botones repetidos con nombre propio, `aria-pressed` | `VinylCard` | `<Button>+ Carrito</Button>` repetido 6 veces con el mismo nombre | `` ariaLabel={`Agregar ${albumName} al carrito`} `` y cada `article` con `aria-labelledby` ([`dd986e8`](https://github.com/DiegoPintoSEGO/side-b/commit/dd986e8), [`8c0a156`](https://github.com/DiegoPintoSEGO/side-b/commit/8c0a156)) |
| 7 | Estado y efectos: en su dueño, reemplazado y no mutado; lo que se calcula no se guarda; efectos con dependencias y limpieza | `App` | Totales del carrito calculados de datos fijos | Carrito en `useState` de `App`, reemplazada con `map`/`filter`/spread; `cartCount` y `cartSubtotal` se calculan en el render ([`15d192c`](https://github.com/DiegoPintoSEGO/side-b/commit/15d192c)) |
| 8 | Archivos: un componente por archivo, rutas con `./`, datos en `src/data/`, un `.module.css` por componente | Todos | Ya cumplía | Sin cambios |
