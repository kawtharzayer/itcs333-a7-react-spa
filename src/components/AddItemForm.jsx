import { useState } from 'react';

function validate(name, price) {
  const errors = {};
  if (name.trim() === '') errors.name = 'Name is required.';

  const amount = Number(price);
  if (price.trim() !== '' && (!Number.isFinite(amount) || amount < 0)) {
    errors.price = 'Enter a number that is 0 or more.';
  }
  return errors;
}

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault(); // Prevent page reload

    // Validate first: if something is wrong, nothing is sent to the server.
    const found = validate(name, price);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const data = { name: name.trim() };
    if (price.trim() !== '') data.price = Number(price);

    setSaving(true);
    const saved = await onAdd(data);
    setSaving(false);

    if (saved) {
      setName('');
      setPrice('');
    } else {
      // Keep what the user typed so they can submit again.
      setErrors({ form: 'The item could not be saved. Please try again.' });
    }
  }

  return (
    <form className="add-form" onSubmit={handleSubmit} noValidate>
      <h2>New item</h2>

      <label htmlFor="item-name">Name</label>
      <input
        id="item-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        aria-invalid={Boolean(errors.name)}
        aria-describedby={errors.name ? 'item-name-error' : undefined}
      />
      {errors.name && <p id="item-name-error" role="alert" className="field-error">{errors.name}</p>}

      <label htmlFor="item-price">Price (optional)</label>
      <input
        id="item-price"
        inputMode="decimal"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        aria-invalid={Boolean(errors.price)}
        aria-describedby={errors.price ? 'item-price-error' : undefined}
      />
      {errors.price && <p id="item-price-error" role="alert" className="field-error">{errors.price}</p>}

      {errors.form && <p role="alert" className="field-error">{errors.form}</p>}

      <button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Add item'}</button>
    </form>
  );
}