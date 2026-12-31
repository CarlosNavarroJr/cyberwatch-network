import "./NewsSort.css";

function NewsSort({ sortOrder, onSortChange }) {
  return (
    <div className="news-sort">
      <label htmlFor="news-sort-select" className="news-sort-label">
        Sort by
      </label>

      <select
        id="news-sort-select"
        className="news-sort-select"
        value={sortOrder}
        onChange={(event) => onSortChange(event.target.value)}
      >
        <option value="newest">Newest First</option>

        <option value="oldest">Oldest</option>
      </select>
    </div>
  );
}

export default NewsSort;
