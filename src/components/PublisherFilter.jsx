import "./PublisherFilter.css";

function PublisherFilter({ publishers, selectedPublisher, onPublisherChange }) {
  return (
    <div className="publisher-filter">
      <label htmlFor="publisher-select" className="publisher-filter-label">
        Filter by Publisher
      </label>

      <select
        id="publisher-select"
        className="publisher-filter-select"
        value={selectedPublisher}
        onChange={(event) => onPublisherChange(event.target.value)}
      >
        <option value="">All Publisher</option>

        {publishers.map((publisher) => (
          <option key={publisher} value={publisher}>
            {publisher}
          </option>
        ))}
      </select>
    </div>
  );
}

export default PublisherFilter;
