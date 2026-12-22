import { formatPrice } from '../formatPrice.js';

export default function ItemDetail({ item, onBack }) {
  return (
    <article className="item-detail">
      <h2>{item.name}</h2>
      <p>Price: {formatPrice(item.price)}</p>
      <p className="muted">Item number: {item.id}</p>
      <button type="button" onClick={onBack}>Back to list</button>
    </article>
  );
}