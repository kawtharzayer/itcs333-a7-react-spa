import { useEffect, useState } from 'react';
import AddItemForm from './components/AddItemForm.jsx';
import ErrorMessage from './components/ErrorMessage.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import ItemList from './components/ItemList.jsx';
import Loading from './components/Loading.jsx';

const API_URL = '/api/items';

export default function App() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading'); // 'loading' | 'error' | 'ready'
  const [selectedId, setSelectedId] = useState(null);

  // Initial load: the empty array means this runs once, when the page opens.
  useEffect(() => {
    fetchItems();
  }, []);

  // GET: load all items
  async function fetchItems() {
    setStatus('loading');
    try {
      const response = await fetch(API_URL);
      if (response.status === 200) {
        const result = await response.json();
        setItems(result);
        setStatus('ready');
      } else {
        // Error: status not 200 (e.g., 404, 500)
        setStatus('error');
      }
    } catch (error) {
      // Error: no connection or JSON parsing error
      console.log('Error fetching items:', error);
      setStatus('error');
    }
  }

  // POST: create a new item. Returns true if it was saved, false if not.
  async function createItem(data) {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) return false; // ok = any 2xx status (create returns 201)

      // Add the item returned by the server, so the list updates without a reload.
      const created = await response.json();
      setItems((current) => [...current, created]);
      return true;
    } catch (error) {
      console.log('Error creating item:', error);
      return false;
    }
  }

  const selectedItem = items.find((item) => item.id === selectedId);

  return (
    <main className="app">
      <h1>Items</h1>

      {status === 'loading' && <Loading />}

      {status === 'error' && <ErrorMessage onRetry={fetchItems} />}

      {status === 'ready' && selectedItem && (
        <ItemDetail item={selectedItem} onBack={() => setSelectedId(null)} />
      )}

      {status === 'ready' && !selectedItem && (
        <>
          <ItemList items={items} onSelect={setSelectedId} />
          <AddItemForm onAdd={createItem} />
        </>
      )}
    </main>
  );
}