import { useEffect, useState } from 'react';
import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selected, setSelected] = useState(null);

  // Runs once when the page opens
  useEffect(() => {
    fetchItems();
  }, []);

  async function fetchItems() {
    try {
      const response = await fetch('/api/items');
      if (response.status === 200) {
        setItems(await response.json());
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    }
    setLoading(false);
  }

  async function addItem(name) {
    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name })
      });
      if (response.status === 201) {
        const newItem = await response.json();
        setItems([...items, newItem]); // add it to the list
      } else {
        alert('Could not add the item.');
      }
    } catch (err) {
      alert('Network error.');
    }
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong.</p>;
  if (selected) return <ItemDetail item={selected} onBack={() => setSelected(null)} />;

  return (
    <div>
      <h1>Items</h1>
      <ItemList items={items} onSelect={setSelected} />
      <AddItemForm onAdd={addItem} />
    </div>
  );
}
