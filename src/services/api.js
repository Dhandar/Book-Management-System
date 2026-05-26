// ─────────────────────────────────────────────────────────────
//  Book API Service
//  By default uses MockAPI (localStorage-based).
//  To switch to a real API, set VITE_API_URL in your .env file.
//  e.g. VITE_API_URL=https://YOUR-ID.mockapi.io/api/v1/books
// ─────────────────────────────────────────────────────────────

const API_URL = import.meta.env.VITE_API_URL;

// ── Seed data for the local mock ──────────────────────────────
const SEED_BOOKS = [
  { id: '1', title: 'The Name of the Wind', author: 'Patrick Rothfuss', genre: 'Fantasy', year: 2007, description: 'A young man grows up to be the most notorious wizard his world has ever seen.' },
  { id: '2', title: 'Dune', author: 'Frank Herbert', genre: 'Science Fiction', year: 1965, description: 'Set in the distant future amidst a feudal interstellar society.' },
  { id: '3', title: 'Sapiens', author: 'Yuval Noah Harari', genre: 'History', year: 2011, description: 'A brief history of humankind exploring how Homo sapiens came to dominate Earth.' },
  { id: '4', title: 'Gone Girl', author: 'Gillian Flynn', genre: 'Thriller', year: 2012, description: 'On the morning of their fifth wedding anniversary, Amy Dunne disappears.' },
  { id: '5', title: 'The Alchemist', author: 'Paulo Coelho', genre: 'Fiction', year: 1988, description: 'A shepherd boy travels from Andalusia to Egypt in search of a treasure.' },
  { id: '6', title: 'Educated', author: 'Tara Westover', genre: 'Biography', year: 2018, description: 'A memoir about a woman who grows up in a survivalist family and earns a PhD.' },
];

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

// ── Local (localStorage) mock ─────────────────────────────────
const STORAGE_KEY = 'bibliostack_books';

const localApi = {
  _load: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || SEED_BOOKS;
    } catch {
      return SEED_BOOKS;
    }
  },
  _save: (data) => localStorage.setItem(STORAGE_KEY, JSON.stringify(data)),

  getAll: async () => {
    await delay(350);
    return localApi._load();
  },
  create: async (book) => {
    await delay(400);
    const books = localApi._load();
    const newBook = { ...book, id: Date.now().toString() };
    localApi._save([...books, newBook]);
    return newBook;
  },
  update: async (id, book) => {
    await delay(400);
    const books = localApi._load().map((b) => (b.id === id ? { ...b, ...book } : b));
    localApi._save(books);
    return books.find((b) => b.id === id);
  },
  delete: async (id) => {
    await delay(350);
    localApi._save(localApi._load().filter((b) => b.id !== id));
    return true;
  },
};

// ── Remote REST API (MockAPI / JSON Server / any REST backend) ─
const remoteApi = {
  getAll: async () => {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Failed to fetch books');
    return res.json();
  },
  create: async (book) => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book),
    });
    if (!res.ok) throw new Error('Failed to create book');
    return res.json();
  },
  update: async (id, book) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book),
    });
    if (!res.ok) throw new Error('Failed to update book');
    return res.json();
  },
  delete: async (id) => {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete book');
    return true;
  },
};

// ── Export the right implementation ──────────────────────────
export const bookApi = API_URL ? remoteApi : localApi;
