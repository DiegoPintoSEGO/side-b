const STORAGE_KEY = 'sideb:eventos';

// Lee los cupos guardados; si no hay nada (o está dañado), usa los iniciales.
export const loadEventSpots = (fallback) => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) {
    return fallback;
  }

  try {
    // Se mezcla con los iniciales por si se agregó un evento nuevo en los datos.
    return { ...fallback, ...JSON.parse(saved) };
  } catch {
    return fallback;
  }
};

export const saveEventSpots = (eventSpots) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(eventSpots));
};
// ===== Carrito =====
const CART_KEY = 'sideb:carrito';

// Lee el carrito guardado; si no hay nada (o está dañado), empieza vacío.
export const loadCart = (fallback) => {
  const saved = localStorage.getItem(CART_KEY);
  if (saved === null) {
    return fallback;
  }

  try {
    return JSON.parse(saved);
  } catch {
    return fallback;
  }
};

export const saveCart = (cart) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};
