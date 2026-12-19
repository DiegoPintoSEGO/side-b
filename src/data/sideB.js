// Información inicial de SIDE B, tomada del diseño en Figma.
// En la heladería el objeto `menuItem` estaba en App.jsx; aquí hay muchos
// datos, así que viven en este archivo y App.jsx los importa.

export const announcement =
  '✦ PRENSADOS AUDIÓFILOS DE 180G • ENVÍO ASEGURADO GRATIS DESDE $90 • CUPÓN 10%: VINILO10 ✦';

export const navLinks = [
  { id: 1, label: 'Inicio', href: '#inicio', active: true },
  { id: 2, label: 'Catálogo de Vinilos', href: '#catalogo' },
  { id: 3, label: 'Accesorios y Cuidado', href: '#accesorios' },
  { id: 4, label: 'Artistas', href: '#artistas' },
  { id: 5, label: 'Eventos Hi-Fi', href: '#eventos' },
];

export const hero = {
  badge: '● CURADURÍA ANALÓGICA DESDE EL SURCO',
  title: 'El ritual del vinilo de 180 gramos y la alta fidelidad.',
  description:
    'Prensados audiófilos masterizados de cintas originales, accesorios de precisión para el cuidado de tu tornamesa, biografías conectadas a la discografía de cada artista y sesiones de escucha en sala acústica.',
  primaryCta: 'Explorar Catálogo de Vinilos →',
  secondaryCta: 'Cuidado & Accesorios Hi-Fi',
  featuredLabel: 'EDICIÓN DESTACADA SIDE B',
  featuredVinylId: 'vinilo-1', // Random Access Memories
};

export const filters = [
  { id: 2, label: 'Década', value: 'Todas las épocas' },
  { id: 3, label: 'Ordenar', value: 'Destacados Side B' },
];

// Catálogo de vinilos (R1, R3): 6 productos reales de la tienda.
// El "id" es texto y único en toda la tienda, así sirve como key en las listas
// y como id del producto dentro de la batea (carrito).
export const vinyls = [
  {
    id: 'vinilo-1',
    album: { title: 'Random Access Memories', artist: 'Daft Punk', genre: 'French House', year: 2013 },
    format: '2xLP • 180g • Gatefold + Booklet',
    highlight: 'Bestseller Side B',
    discColor: '#141418', // color del disco que asoma detrás de la portada
    price: 42.5,
    stock: 10,
  },
  {
    id: 'vinilo-2',
    album: { title: 'After Hours', artist: 'The Weeknd', genre: 'R&B / Synthwave', year: 2020 },
    format: '2xLP • 180g • Edición Especial',
    highlight: 'Edición Especial 2LP',
    discColor: '#D46A4C',
    price: 50,
    stock: 6,
  },
  {
    id: 'vinilo-3',
    album: { title: 'Un Verano Sin Ti', artist: 'Bad Bunny', genre: 'Urbano / Reggaetón', year: 2022 },
    format: '2xLP • Vinilo Color • Gatefold',
    highlight: 'Favorito del Público',
    discColor: '#E5A93C',
    price: 30,
    stock: 8,
  },
  {
    id: 'vinilo-4',
    album: { title: 'Baño María', artist: 'CA7RIEL & Paco Amoroso', genre: 'Trap / Funk', year: 2024 },
    format: '1xLP • 180g • Edición Deluxe',
    highlight: 'Edición Deluxe',
    discColor: '#34D399',
    price: 38,
    stock: 4,
  },
  {
    id: 'vinilo-5',
    album: { title: 'Currents', artist: 'Tame Impala', genre: 'Psicodelia', year: 2015 },
    format: '2xLP • 180g • Gatefold',
    highlight: 'Nuevo Ingreso',
    discColor: '#8B5CF6',
    price: 45,
    stock: 5,
  },
  {
    id: 'vinilo-6',
    album: { title: 'Rumours', artist: 'Fleetwood Mac', genre: 'Rock Clásico', year: 1977 },
    format: '1xLP • 180g • Remasterizado',
    highlight: 'Clásico Remasterizado',
    discColor: '#F5F0E6',
    price: 35,
    stock: 0, // agotado: muestra la vista condicional "Agotado" (R5)
  },
];

export const accessories = [
  {
    id: 'acc-1',
    name: 'Soporte de vinilos · Roble macizo',
    category: 'Soportes y Exhibición',
    description:
      "Soporte minimalista tallado en roble macizo natural para 35 LPs con ranura frontal 'Now Playing'.",
    price: 22,
    stock: 15,
  },
  {
    id: 'acc-2',
    name: 'Funda acrílica protectora',
    category: 'Fundas y Protección',
    description:
      'Acrílico transparente de grado museo con filtro UV y tratamiento antiestático contra polvo y humedad.',
    price: 24,
    stock: 19,
  },
  {
    id: 'acc-3',
    name: 'Kit completo de limpieza',
    category: 'Limpieza y Cuidado',
    description:
      'Incluye cepillo curvo de terciopelo, fluido purificado libre de alcohol y limpiador de aguja.',
    price: 20,
    stock: 22,
  },
];

export const artists = [
  {
    id: 1,
    name: 'The Weeknd',
    genre: 'R&B / Synthwave',
    listeners: '114M oyentes',
    description:
      'Atmósferas cinematográficas de los 80, sintetizadores analógicos y producción vanguardista en formato 2LP.',
    records: [{ id: 1, title: 'After Hours · The Weeknd', price: 50 }],
  },
  {
    id: 2,
    name: 'Daft Punk',
    genre: 'French House',
    listeners: '28M oyentes',
    description:
      'Sintetizadores modulares vintage, vocoders analógicos y grabación en cinta magnética para alta fidelidad.',
    records: [{ id: 1, title: 'Random Access Memories · Daft Punk', price: 42.5 }],
  },
  {
    id: 3,
    name: 'CA7RIEL & Paco Amoroso',
    genre: 'Trap/Funk',
    listeners: '6.5M oyentes',
    description:
      'Virtuosismo instrumental, groove ácido, funk distorsionado y energía explosiva llevada al vinilo de 180g.',
    records: [{ id: 1, title: 'Baño María (Edición Vinilo Deluxe)', price: 38 }],
  },
];

export const events = [
  {
    id: 1,
    type: 'Sesión de Escucha Hi-Fi',
    date: '25 OCT',
    title: 'Random Access Memories a oscuras',
    schedule: '20:30 – 22:30 hrs',
    place: 'Sala Acústica Side B (Subsuelo Hi-Fi)',
    description:
      "Escucha inmersiva en oscuridad total de los 4 lados de 'Random Access Memories' de Daft Punk.",
    price: 15,
    spots: 12,
  },
  {
    id: 2,
    type: 'Listening Party Nocturna',
    date: '08 NOV',
    title: 'After Hours · Listening Party',
    schedule: '21:30 – 00:00 hrs',
    place: 'Lounge & Sala Roja Side B',
    description:
      "Ambientación neón carmesí y reproducción completa en vinilo doble de 'After Hours' de The Weeknd.",
    price: 18,
    spots: 9,
  },
  {
    id: 3,
    type: 'Vinyl DJ Set & Feria',
    date: '22 NOV',
    title: 'Noche Punk en Vinilo',
    schedule: '20:00 – 01:00 hrs',
    place: 'Patio Central & Sala Side B',
    description:
      'Selección en vivo 100% en 7 pulgadas y LPs de Punk clásico, Post-Punk y vanguardia alternativa.',
    price: 12,
    spots: 18,
  },
];

export const checkoutSteps = [
  { id: 1, text: 'Datos del Coleccionista y Dirección de Entrega en Caja Rígida' },
  { id: 2, text: 'Selección de Envío Express o Retiro en Tienda Side B' },
  { id: 3, text: 'Descuento automático de Stock al confirmar la orden' },
];

// Secciones de la página para el menú desplegable del header.
// El "id" es el mismo que usa cada <Section id="..."> en App.jsx.
export const sections = [
  { id: 'catalogo', label: 'Catálogo de Vinilos' },
  { id: 'accesorios', label: 'Accesorios y Cuidado' },
  { id: 'artistas', label: 'Artistas' },
  { id: 'eventos', label: 'Eventos Hi-Fi' },
];
