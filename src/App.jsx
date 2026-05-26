import { useState, useEffect, useCallback } from 'react';
import BookCard from './components/BookCard';
import BookForm from './components/BookForm';
import ConfirmDelete from './components/ConfirmDelete';
import Toolbar from './components/Toolbar';
import StatBar from './components/StatBar';
import Toast from './components/Toast';
import { bookApi } from './services/api';
import './App.css';

export default function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [genreFilter, setGenreFilter] = useState('All');
  const [sortBy, setSortBy] = useState('added');
  const [showForm, setShowForm] = useState(false);
  const [editBook, setEditBook] = useState(null);
  const [deleteBook, setDeleteBook] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState(null);

  const notify = (msg, type = 'success') =>
    setToast({ msg, type, key: Date.now() });

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await bookApi.getAll();
      setBooks(data);
    } catch {
      setError('Failed to load books. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchBooks(); }, [fetchBooks]);

  const handleAdd = async (form) => {
    try {
      const book = await bookApi.create(form);
      setBooks(prev => [...prev, book]);
      setShowForm(false);
      notify('Book added to collection!');
    } catch {
      notify('Failed to add book.', 'error');
    }
  };

  const handleUpdate = async (form) => {
    try {
      const updated = await bookApi.update(editBook.id, form);
      setBooks(prev => prev.map(b => b.id === updated.id ? updated : b));
      setEditBook(null);
      notify('Book updated!');
    } catch {
      notify('Failed to update book.', 'error');
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await bookApi.delete(deleteBook.id);
      setBooks(prev => prev.filter(b => b.id !== deleteBook.id));
      setDeleteBook(null);
      notify('Book removed from collection.');
    } catch {
      notify('Failed to delete book.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const genres = [...new Set(books.map(b => b.genre))].sort();

  const filtered = books
    .filter(b => {
      const q = search.toLowerCase();
      return (
        (!q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)) &&
        (genreFilter === 'All' || b.genre === genreFilter)
      );
    })
    .sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'author') return a.author.localeCompare(b.author);
      if (sortBy === 'year') return b.year - a.year;
      return 0;
    });

  return (
    <>
      <header className="app-header">
        <div>
          <div className="app-logo">Biblio<span>stack</span></div>
          <div className="header-count">{books.length} books in your collection</div>
        </div>
        <button className="add-btn" onClick={() => setShowForm(true)}>
          + Add Book
        </button>
      </header>

      {!loading && !error && <StatBar books={books} />}

      <Toolbar
        search={search}
        onSearch={setSearch}
        genres={genres}
        genreFilter={genreFilter}
        onGenreFilter={setGenreFilter}
        sortBy={sortBy}
        onSort={setSortBy}
      />

      {!loading && (
        <div className="results-bar">
          {filtered.length === books.length
            ? `Showing all ${books.length} books`
            : `Showing ${filtered.length} of ${books.length} books`}
          {search && ` matching "${search}"`}
          {genreFilter !== 'All' && ` in ${genreFilter}`}
        </div>
      )}

      {error && (
        <div className="error-state">
          <p>{error}</p>
          <button className="btn-secondary" onClick={fetchBooks}>Try Again</button>
        </div>
      )}

      <div className="books-grid">
        {loading
          ? Array(6).fill(0).map((_, i) => <div key={i} className="book-card skeleton-card"><div className="skeleton" /></div>)
          : filtered.length === 0
            ? (
              <div className="empty-state">
                <div className="empty-icon">📚</div>
                <h3>{search || genreFilter !== 'All' ? 'No books found' : 'Your shelf is empty'}</h3>
                <p>{search || genreFilter !== 'All' ? 'Try adjusting your search or filters.' : 'Add your first book to get started.'}</p>
                {!search && genreFilter === 'All' && (
                  <button className="btn-primary" onClick={() => setShowForm(true)}>Add First Book</button>
                )}
              </div>
            )
            : filtered.map((book, i) => (
              <BookCard
                key={book.id}
                book={book}
                index={i}
                onEdit={() => setEditBook(book)}
                onDelete={() => setDeleteBook(book)}
              />
            ))
        }
      </div>

      {showForm && <BookForm onSave={handleAdd} onClose={() => setShowForm(false)} />}
      {editBook && <BookForm initial={editBook} onSave={handleUpdate} onClose={() => setEditBook(null)} />}
      {deleteBook && (
        <ConfirmDelete
          book={deleteBook}
          onConfirm={handleDelete}
          onClose={() => setDeleteBook(null)}
          loading={deleting}
        />
      )}
      {toast && <Toast key={toast.key} msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
    </>
  );
}
