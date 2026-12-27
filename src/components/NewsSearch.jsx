import "./NewsSearch.css";

function NewsSearch({ searchQuery, onSearchChange }) {
  return (
    <div className="news-search" role="search">
      <label htmlFor="news-search-input" className="news-search-label">
        Search Cybersecurity News
      </label>

      <div className="news-search-container">
        <svg
          className="news-search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m16 16 5 5" />
        </svg>

        <input
          id="news-search-input"
          type="search"
          className="news-search-input"
          placeholder="Search threats, vulnerabilities, publishers..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          maxLength={150}
        />

        {searchQuery && (
          <button
            type="button"
            className="news-search-clear"
            onClick={() => onSearchChange("")}
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

export default NewsSearch;
