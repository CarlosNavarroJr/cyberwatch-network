import "./ArticleCard.css";

function ArticleCard({ article }) {
  const publicationDate = parsePublicationDate(article.publishedAt);

  const publicationDateFormatter = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

  function parsePublicationDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return null;
    }

    const date = new Date(`${value}T00:00:00Z`);

    if (
      !Number.isFinite(date.getTime()) ||
      date.toISOString().slice(0, 10) !== value
    ) {
      return null;
    }

    return date;
  }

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

          {publicationDate ? (
            <time dateTime={article.publishedAt}>
              {publicationDateFormatter.format(publicationDate)}
            </time>
          ) : (
            <span>Publication date unavailable</span>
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
