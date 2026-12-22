// Mock API for `npm run dev` only. The tests use their own server in tests/setup.js.
import { http, HttpResponse } from 'msw';
import { setupWorker } from 'msw/browser';

// Kept in memory, so added items disappear when the page is reloaded.
const items = [
  { id: 1, name: 'Notebook', price: 3.5 },
  { id: 2, name: 'Pen', price: 1.25 }
];

export const worker = setupWorker(
  http.get('/api/items', () => HttpResponse.json(items)),
  http.post('/api/items', async ({ request }) => {
    const created = { id: items.length + 1, ...(await request.json()) };
    items.push(created);
    return HttpResponse.json(created, { status: 201 });
  })
);