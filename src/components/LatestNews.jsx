import ArticleCard from "./ArticleCard";
import { newsArticles } from "../data/newsArticles";
import "./LatestNews.css";

function LatestNews() {
  return (
    <section
      id="latest-news"
      className="section latest-news"
      aria-labelledby="latest-news-title"
    >
      <div className="container">
        <div className="latest-news-header">
          <div>
            <h2 id="latest-news-title" className="section-title">
              Latest Cybersecurity News
            </h2>

            <p className="section-description">
              Explore cybersecurity threats, vulnerabilities, and security
              developments.
            </p>

            <p className="latest-news-notice">
              Demo articles — live RSS feeds coming in Phase 3.
            </p>
          </div>
        </div>

        {newsArticles.length > 0 ? (
          <div className="latest-news-grid">
            {newsArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <p className="latest-news-empty">
            No articles are currently available.
          </p>
        )}
      </div>
    </section>
  );
}

export default LatestNews;
