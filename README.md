# 📚 Bibliostack — Book Management System

A clean, production-grade React application for managing your book collection. Built with Vite + React 18, featuring full CRUD operations, search, filtering, sorting, and a mock API that works offline.

---

## Features

- **View** all books in a responsive card grid
- **Add** new books via a validated modal form
- **Edit** existing books in place
- **Delete** books with confirmation dialog
- **Search** by title or author (real-time)
- **Filter** by genre
- **Sort** by title, author, year, or date added
- **Statistics** bar with total books, genre count, and newest year
- **Loading skeletons** while data fetches
- **Toast notifications** for all actions
- **Error handling** with retry
- **Persists** across sessions via localStorage (or connect a real API)

---

## Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/Dhandar/Book-Management-System.git
cd bibliostack

# 2. Install dependencies
npm install

# 3. Run in development mode
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) — the app is pre-seeded with 6 sample books.

---

## API Integration

By default the app uses **localStorage** as a mock API (no backend needed, works offline).

```

Then set `VITE_API_URL` to your API endpoint.

### Option A: MockAPI.io (recommended for quick demo)

1. Go to [https://mockapi.io](https://mockapi.io) and create a free account
2. Create a new project
3. Add a resource called `books` with these fields:

| Field        | Type   |
|--------------|--------|
| title        | String |
| author       | String |
| genre        | String |
| year         | Number |
| description  | String |

4. Copy your endpoint URL and add to `.env`:

```
VITE_API_URL=https://YOUR-ID.mockapi.io/api/v1/books
```

### Option B: JSON Server (local dev)

```bash
npm install -g json-server
echo '{"books":[]}' > db.json
json-server --watch db.json --port 3001
```

```
VITE_API_URL=http://localhost:3001/books
```

The API service (`src/services/api.js`) expects a standard REST interface:

| Method | Endpoint        | Action       |
|--------|-----------------|--------------|
| GET    | /books          | Fetch all    |
| POST   | /books          | Create       |
| PUT    | /books/:id      | Update       |
| DELETE | /books/:id      | Delete       |

---

## Project Structure

```
bibliostack/
├── src/
│   ├── components/
│   │   ├── BookCard.jsx        # Individual book card
│   │   ├── BookForm.jsx        # Add / Edit modal form
│   │   ├── ConfirmDelete.jsx   # Delete confirmation dialog
│   │   ├── Toolbar.jsx         # Search, filter, sort controls
│   │   ├── StatBar.jsx         # Stats + Toast component
│   │   └── Toast.jsx           # Re-export
│   ├── services/
│   │   └── api.js              # API layer (mock + remote)
│   ├── constants.js            # Genres, colors
│   ├── App.jsx                 # Root component + state
│   ├── App.css                 # All styles
│   └── main.jsx                # Entry point
├── index.html
├── vite.config.js
├── package.json
├── .env.example
└── .gitignore
```

---

## Deployment

### Vercel (recommended)

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deployments on push.

Add your `VITE_API_URL` environment variable in the Vercel dashboard under **Settings → Environment Variables**.

### Netlify

```bash
npm run build
# Drag the `dist/` folder to netlify.com/drop
```

Or connect via GitHub and set build command `npm run build`, publish directory `dist`.

### Build manually

```bash
npm run build
# Output is in dist/ — deploy to any static host
```

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI library |
| Vite | Build tool & dev server |
| CSS (custom) | Styling (no external UI lib) |
| localStorage | Mock persistence |
| MockAPI / JSON Server | Optional real backend |

---

## Setup for Evaluation

1. Fork / clone this repo
2. `npm install && npm run dev`
3. All CRUD features work immediately with localStorage
4. For live API: set `VITE_API_URL` in `.env` (see above)
5. Deploy to Vercel with one command: `npx vercel`

---
