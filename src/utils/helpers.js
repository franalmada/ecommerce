export const formatPrice = (price) => {
  return `Gs ${price.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
};