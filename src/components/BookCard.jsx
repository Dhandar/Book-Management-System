import { getGenreStyle } from '../constants';

export default function BookCard({ book, index, onEdit, onDelete }) {
  const gs = getGenreStyle(book.genre);

  return (
    <div className="book-card" style={{ animationDelay: `${index * 40}ms` }}>
      <div className="book-spine" style={{ background: gs.spine }} />
      <div className="book-body">
        <span
          className="book-genre-badge"
          style={{ background: gs.badge, color: gs.text }}
        >
          {book.genre}
        </span>
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">
          by {book.author}
          <em> · {book.year}</em>
        </p>
        {book.description && <p className="book-desc">{book.description}</p>}
        <div className="book-actions">
          <button className="action-btn edit-btn" onClick={onEdit}>
            ✎ Edit
          </button>
          <button className="action-btn del-btn" onClick={onDelete}>
            ✕ Delete
          </button>
        </div>
      </div>
    </div>
  );
}
