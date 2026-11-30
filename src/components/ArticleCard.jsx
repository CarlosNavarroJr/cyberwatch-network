import "./ArticleCard.css";

function ArticleCard({ article }) {
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${article.publishedAt}T00:00:00Z`));

  return (
    <article className="article-card">
      <div
        className={`article-card-image article-card-image--${article.visual}`}
      >
        {article.imageUrl ? (
          <img src={article.imageUrl} alt="" loading="lazy" />
        ) : (
          <div className="article-card-placeholder">
            <span aria-hidden="true">◇</span>
            <span>{article.category}</span>
          </div>
        )}
      </div>

      <div className="article-card-content">
        <span className="article-card-category">{article.category}</span>

        <h3 className="article-card-title">{article.title}</h3>

        <p className="article-card-description">{article.description}</p>

        <div className="article-card-meta">
          <span>{article.source}</span>

          <time dateTime={article.publishedAt}>{formattedDate}</time>
        </div>

        {article.url ? (
          <a
            href={article.url}
            className="article-card-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read original target
            <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <span className="article-card-demo">
            Sample article - RSS coming soon
          </span>
        )}
      </div>
    </article>
  );
}

export default ArticleCard;
