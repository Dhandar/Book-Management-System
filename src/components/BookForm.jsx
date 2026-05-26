import { useState } from 'react';
import { GENRES } from '../constants';

const CURRENT_YEAR = new Date().getFullYear();

export default function BookForm({ initial, onSave, onClose }) {
  const [form, setForm] = useState({
    title: '',
    author: '',
    genre: 'Fiction',
    year: CURRENT_YEAR,
    description: '',
    ...initial,
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.author.trim()) e.author = 'Author is required';
    if (!form.year || form.year < 1000 || form.year > CURRENT_YEAR + 5)
      e.year = 'Enter a valid publication year';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      await onSave({ ...form, year: Number(form.year) });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
        <div className="modal-header">
          <h2 className="modal-title" id="form-title">
            {initial ? 'Edit Book' : 'Add New Book'}
          </h2>
          <button className="close-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <form className="modal-body" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="title">Title *</label>
            <input
              id="title"
              className={`form-input ${errors.title ? 'error' : ''}`}
              value={form.title}
              onChange={set('title')}
              placeholder="Book title"
            />
            {errors.title && <p className="form-error">{errors.title}</p>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="author">Author *</label>
            <input
              id="author"
              className={`form-input ${errors.author ? 'error' : ''}`}
              value={form.author}
              onChange={set('author')}
              placeholder="Author name"
            />
            {errors.author && <p className="form-error">{errors.author}</p>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="genre">Genre</label>
              <select
                id="genre"
                className="form-input"
                value={form.genre}
                onChange={set('genre')}
              >
                {GENRES.map((g) => <option key={g}>{g}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="year">Year *</label>
              <input
                id="year"
                type="number"
                className={`form-input ${errors.year ? 'error' : ''}`}
                value={form.year}
                onChange={set('year')}
                min="1000"
                max={CURRENT_YEAR + 5}
              />
              {errors.year && <p className="form-error">{errors.year}</p>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="description">Description</label>
            <textarea
              id="description"
              className="form-input"
              rows={3}
              value={form.description}
              onChange={set('description')}
              placeholder="Brief description (optional)"
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? 'Saving…' : initial ? 'Update Book' : 'Add Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
