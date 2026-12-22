import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(e) {
    e.preventDefault(); // Prevent page reload

    if (name.trim() === '') {
      setMessage('Name is required.');
      return;
    }

    onAdd(name.trim());
    setName('');
    setMessage('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Add</button>
      <p>{message}</p>
    </form>
  );
}
