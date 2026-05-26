const SORT_OPTIONS = [
  { value: 'added', label: 'Added' },
  { value: 'title', label: 'Title' },
  { value: 'author', label: 'Author' },
  { value: 'year', label: 'Year' },
];

export default function Toolbar({ search, onSearch, genres, genreFilter, onGenreFilter, sortBy, onSort }) {
  return (
    <div className="toolbar">
      <div className="search-wrap">
        <input
          className="search-input"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search by title or author…"
          aria-label="Search books"
        />
      </div>

      <select
        className="filter-select"
        value={genreFilter}
        onChange={(e) => onGenreFilter(e.target.value)}
        aria-label="Filter by genre"
      >
        <option value="All">All Genres</option>
        {genres.map((g) => <option key={g}>{g}</option>)}
      </select>

      <div className="sort-btns" role="group" aria-label="Sort by">
        {SORT_OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            className={`sort-btn ${sortBy === value ? 'active' : ''}`}
            onClick={() => onSort(value)}
            aria-pressed={sortBy === value}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
