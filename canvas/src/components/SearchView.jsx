import { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

export default function SearchView() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const timerRef = useRef(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setLoading(true);
      fetch(`/api/search?q=${encodeURIComponent(query.trim())}`)
        .then((r) => r.json())
        .then(setResults)
        .catch(() => setResults([]))
        .finally(() => setLoading(false));
    }, 300);

    return () => clearTimeout(timerRef.current);
  }, [query]);

  const handleResultClick = (result) => {
    const path = result.file || '';
    if (path.includes('feature-map')) {
      navigate('/feature-map');
    } else if (result.reqId) {
      navigate(`/requirements/${result.reqId}`);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="p-8 max-w-3xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Search</h2>
        <p className="text-text-secondary text-sm mt-1">
          Search across all artifacts and documents
        </p>
      </div>

      {/* Search input */}
      <div className="relative mb-8">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          autoFocus
          placeholder="Search artifacts, requirements, documents..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-surface-raised pl-12 pr-4 py-3.5 rounded-xl border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors text-sm"
        />
      </div>

      {/* Results */}
      {loading && (
        <div className="flex items-center gap-2 text-text-muted text-sm mb-4">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          Searching...
        </div>
      )}

      {!loading && query.trim() && results.length === 0 && (
        <p className="text-text-muted text-sm">No results found for "{query}"</p>
      )}

      {results.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs text-text-muted mb-4">
            {results.length} result{results.length !== 1 ? 's' : ''}
          </p>
          {results.map((result, i) => (
            <button
              key={i}
              onClick={() => handleResultClick(result)}
              className="w-full text-left bg-surface-raised border border-border rounded-xl p-4 hover:border-accent/50 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2 mb-2">
                {result.reqId && (
                  <span className="text-xs font-mono text-accent">{result.reqId}</span>
                )}
                <span className="text-xs text-text-muted font-mono truncate">
                  {result.file}
                </span>
              </div>
              {result.snippet && (
                <p className="text-sm text-text-secondary line-clamp-3 leading-relaxed">
                  {result.snippet}
                </p>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
