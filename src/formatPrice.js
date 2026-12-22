// Price is optional in the form, so an item may not have one.
export function formatPrice(price) {
  return typeof price === 'number' ? `$${price.toFixed(2)}` : 'not set';
}