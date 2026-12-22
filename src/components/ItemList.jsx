import { formatPrice } from '../formatPrice.js';

export default function ItemList({ items, onSelect }) {
  if (items.length === 0) return <p>No items yet.</p>;

  return (
    <ul className="item-list">
      {items.map((item) => (
        <li key={item.id}>
          <button type="button" onClick={() => onSelect(item.id)}>
            <span>{item.name}</span>
            <span className="muted">{formatPrice(item.price)}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}