import "./ArticleCard.css";

function ArticleCard({ article }) {
  const dateValue = article.publishedAtISO ?? article.publishedAt;

  const publishedDate = new Date(dateValue);

  const hasValidDate =
    dateValue != null && !Number.isNaN(publishedDate.getTime());

  const formattedDate = hasValidDate
    ? new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        ...(article.publishedAtISO
          ? {
              hour: "numeric",
              minute: "2-digit",
              timeZoneName: "short",
            }
          : {
              timeZone: "UTC",
            }),
      }).format(publishedDate)
    : "Date unavailable";

  return (
    <article className="article-card">
      <div
        className={`article-card-image article-card-image--${article.visual}`}
      >
        {article.imageUrl ? (
          <img src={article.imageUrl} alt="" loading="lazy" />
        ) : (
          <div className="article-card-placeholder" aria-hidden="true">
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

          {hasValidDate ? (
            <time dateTime={dateValue}>{formattedDate}</time>
          ) : (
            <span>Date unavailable</span>
          )}
        </div>

        {article.url ? (
          <a
            href={article.url}
            className="article-card-link"
            aria-label={`Read original article: ${article.title} (opens in a new tab)`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read Original Article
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
