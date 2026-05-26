import { useEffect } from 'react';

export function StatBar({ books }) {
  const genres = new Set(books.map((b) => b.genre)).size;
  const newest = books.length ? Math.max(...books.map((b) => Number(b.year))) : '—';
  const stats = [
    { label: 'Total Books', value: books.length },
    { label: 'Genres', value: genres },
    { label: 'Latest Year', value: newest },
  ];
  return (
    <div className="stat-bar">
      {stats.map(({ label, value }) => (
        <div key={label} className="stat">
          <div className="stat-label">{label}</div>
          <div className="stat-val">{value}</div>
        </div>
      ))}
    </div>
  );
}

export function Toast({ msg, type, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2800);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className={`toast ${type}`} role="status" aria-live="polite">
      <span>{type === 'success' ? '✓' : '✕'}</span>
      {msg}
    </div>
  );
}

export default StatBar;
