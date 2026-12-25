import { useEffect, useState } from "react";

import ArticleCard from "./ArticleCard";
import NewsCategories from "./NewsCategories";
import { fetchNewsArticles } from "../services/newsApi";

import "./LatestNews.css";

function LatestNews() {
  const [articles, setArticles] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All News");

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [cacheStatus, setCacheStatus] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadNews() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchNewsArticles(controller.signal);

        if (controller.signal.aborted) return;

        setArticles(data.articles);
        setCacheStatus(data.cache?.status ?? null);
      } catch (err) {
        if (controller.signal.aborted) return;

        setError(err.message);
        setArticles([]);
        setCacheStatus(null);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadNews();

    return () => controller.abort();
  }, [retryCount]);

  const filteredArticles =
    selectedCategory === "All News"
      ? articles
      : articles.filter((article) => article.category === selectedCategory);

  function handleRetry() {
    setRetryCount((count) => count + 1);
  }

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
              Demo articles — live RSS feeds coming soon
            </p>
          </div>
        </div>

        <NewsCategories
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {isLoading ? (
          <p className="latest-news-message" role="status">
            Loading cybersecurity news...
          </p>
        ) : error ? (
          <div className="latest-news-message" role="alert">
            <p>Unable to load cybersecurity news.</p>
            <p>{error}</p>

            <button
              type="button"
              className="latest-news-retry"
              onClick={handleRetry}
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            {cacheStatus === "stale" && (
              <p>
                Showing recently cached articles because the news sources are
                temporarily unavailable.
              </p>
            )}

            <p className="latest-news-results" role="status">
              Showing {filteredArticles.length} of {articles.length} articles
            </p>

            {filteredArticles.length > 0 ? (
              <div className="latest-news-grid">
                {filteredArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            ) : (
              <p className="latest-news-empty">
                {articles.length === 0
                  ? "No cybersecurity articles are currently available."
                  : "No articles are available in this category."}
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default LatestNews;
