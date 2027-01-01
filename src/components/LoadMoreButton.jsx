import "./LoadMoreButton.css";

function LoadMoreButton({ remainingCount, nextBatchSize, onLoadMore }) {
  return (
    <div className="load-more">
      <button
        type="button"
        className="laod-more-button"
        onClick={onLoadMore}
        aria-controls="news-articles-grid"
      >
        Load More Articles ({nextBatchSize})
        <svg
          className="load-more-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <p className="laod-more-remaining">
        {remainingCount} {remainingCount === 1 ? "article" : "article"}{" "}
        remaining
      </p>
    </div>
  );
}

export default LoadMoreButton;
