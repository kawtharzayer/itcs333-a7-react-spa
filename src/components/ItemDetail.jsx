export default function ItemDetail({ item, onBack }) {
  return (
    <div>
      <h1>{item.name}</h1>
      <p>Price: {item.price ? '$' + item.price : 'not set'}</p>
      <button onClick={onBack}>Back</button>
    </div>
  );
}
