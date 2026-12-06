import { useEffect, useState, useCallback } from 'react';
import { fetchPlants } from './api.js';
import Filters from './components/Filters.jsx';
import PlantCard from './components/PlantCard.jsx';
import Pagination from './components/Pagination.jsx';

const PAGE_SIZE = 6;
const EMPTY_FILTERS = { sunlight: [], soil: [], water: [], bloomSeason: [] };

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem('favoritePlants')) || [];
  } catch {
    return [];
  }
}

export default function App() {
  const [searchInput, setSearchInput] = useState('');
  const [q, setQ] = useState('');
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [sort, setSort] = useState('name');
  const [page, setPage] = useState(1);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favorites, setFavorites] = useState(loadFavorites);

  const [result, setResult] = useState({ data: [], total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  // Debounce the search box so we don't hit the API on every keystroke
  useEffect(() => {
    const t = setTimeout(() => {
      setQ(searchInput.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(t);
  }, [searchInput]);

  useEffect(() => {
    localStorage.setItem('favoritePlants', JSON.stringify(favorites));
  }, [favorites]);

  // Fetch whenever search / filters / sort / page change
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    fetchPlants(
      { q, filters, sort, page, limit: PAGE_SIZE, ids: favoritesOnly ? favorites : null },
      controller.signal
    )
      .then((data) => {
        setResult(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setLoading(false);
      });
    return () => controller.abort();
  }, [q, filters, sort, page, favoritesOnly, favorites, retryCount]);

  const toggleFilter = useCallback((key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key].includes(value) ? prev[key].filter((v) => v !== value) : [...prev[key], value],
    }));
    setPage(1);
  }, []);

  const toggleFavorite = (id) =>
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));

  const resetAll = () => {
    setSearchInput('');
    setFilters(EMPTY_FILTERS);
    setFavoritesOnly(false);
    setPage(1);
  };

  return (
    <div className="app">
      <header>
        <h1>🌿 Native Plant Finder</h1>
        <p>Search and filter native plants by growing conditions.</p>
      </header>

      <div className="toolbar">
        <input
          type="search"
          placeholder="Search name, description, wildlife…"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          aria-label="Search plants"
        />
        <label>
          Sort by{' '}
          <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }}>
            <option value="name">Name (A–Z)</option>
            <option value="-name">Name (Z–A)</option>
            <option value="height">Height (short → tall)</option>
            <option value="-height">Height (tall → short)</option>
            <option value="newest">Newest added</option>
          </select>
        </label>
        <button
          className={`toggle ${favoritesOnly ? 'on' : ''}`}
          aria-pressed={favoritesOnly}
          onClick={() => { setFavoritesOnly((v) => !v); setPage(1); }}
        >
          ♥ Favorites ({favorites.length})
        </button>
      </div>

      <div className="layout">
        <Filters filters={filters} onToggle={toggleFilter} onClear={() => { setFilters(EMPTY_FILTERS); setPage(1); }} />

        <main aria-busy={loading}>
          {error && (
            <div className="error" role="alert">
              <p>⚠ {error}</p>
              <button onClick={() => setRetryCount((c) => c + 1)}>Try again</button>
            </div>
          )}

          {loading && !error && (
            <div className="loading" role="status">
              <div className="spinner" /> Loading plants…
            </div>
          )}

          {!loading && !error && (
            <>
              <p className="count">
                {result.total} plant{result.total === 1 ? '' : 's'} found
              </p>
              {result.data.length === 0 ? (
                <div className="empty">
                  <p>
                    {favoritesOnly && favorites.length === 0
                      ? 'You have no favorites yet. Tap the ♡ on a plant to save it.'
                      : 'No plants match your search and filters.'}
                  </p>
                  <button onClick={resetAll}>Reset search & filters</button>
                </div>
              ) : (
                <div className="grid">
                  {result.data.map((plant) => (
                    <PlantCard
                      key={plant._id}
                      plant={plant}
                      isFavorite={favorites.includes(plant._id)}
                      onToggleFavorite={toggleFavorite}
                    />
                  ))}
                </div>
              )}
              <Pagination page={page} totalPages={result.totalPages} onChange={setPage} />
            </>
          )}
        </main>
      </div>
    </div>
  );
}
