// Formatea un número como dólares. Usa 'en-US' para que se vea como en el
// Figma ($42.50, con punto). Si prefieres el formato ecuatoriano ($42,50)
// como en la heladería, cambia 'en-US' por 'es-EC'.
// Ojo: ya incluye el símbolo "$", así que no hace falta escribirlo antes.
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};
