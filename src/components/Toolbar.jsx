const REGIONS = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania', 'Antarctic']

export default function Toolbar({
  search, onSearch,
  region, onRegion,
  sort, onSort,
  showFavOnly, onToggleFavOnly,
}) {
  return (
    <div className="toolbar">
      {/* Search */}
      <div className="search-box">
        <input
          id="search-input"
          type="text"
          placeholder="Rechercher un pays…"
          value={search}
          onChange={e => onSearch(e.target.value)}
        />
        {search && (
          <button
            onClick={() => onSearch('')}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.875rem', padding: '0.25rem' }}
            aria-label="Effacer"
          >✕</button>
        )}
      </div>

      {/* Region filter */}
      <select
        id="region-select"
        className="select"
        value={region}
        onChange={e => onRegion(e.target.value)}
      >
        <option value="">Toutes les régions</option>
        {REGIONS.map(r => (
          <option key={r} value={r}>{r}</option>
        ))}
      </select>

      {/* Sort */}
      <select
        id="sort-select"
        className="select"
        value={sort}
        onChange={e => onSort(e.target.value)}
      >
        <option value="name-asc">A → Z</option>
        <option value="name-desc">Z → A</option>
        <option value="pop-desc">Population ↓</option>
        <option value="pop-asc">Population ↑</option>
      </select>

      {/* Favorites only toggle */}
      <button
        id="fav-only-btn"
        className={`btn${showFavOnly ? ' btn--active' : ''}`}
        onClick={onToggleFavOnly}
      >
        Favoris uniquement
      </button>
    </div>
  )
}
