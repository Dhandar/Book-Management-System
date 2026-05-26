// ─── ConfirmDelete ────────────────────────────────────────────
export function ConfirmDelete({ book, onConfirm, onClose, loading }) {
  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal confirm-modal" role="alertdialog" aria-modal="true">
        <div className="modal-header">
          <h2 className="modal-title">Delete Book</h2>
          <button className="close-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="modal-body">
          <p className="confirm-text">Are you sure you want to remove</p>
          <p className="confirm-book">"{book.title}"</p>
          <p className="confirm-text">from your collection? This cannot be undone.</p>
          <div className="modal-actions">
            <button className="btn-secondary" onClick={onClose}>Cancel</button>
            <button className="btn-primary btn-danger" onClick={onConfirm} disabled={loading}>
              {loading ? 'Deleting…' : 'Delete'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ConfirmDelete;
