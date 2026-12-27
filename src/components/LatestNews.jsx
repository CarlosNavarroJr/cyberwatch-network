import { useState } from "react";

import ArticleCard from "./ArticleCard";
import NewsCategories from "./NewsCategories";
import NewsSearch from "./NewsSearch";

import { filterArticles } from "../utils/filterArticles";

import "./LatestNews.css";

function LatestNews({ articles, isLoading, error, cacheStatus, onRetry }) {
  const [selectedCategory, setSelectedCategory] = useState("All News");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = filterArticles(
    articles,
    searchQuery,
    selectedCategory,
  );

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
              developments from trusted publishers.
            </p>
          </div>
        </div>

        <NewsSearch searchQuery={searchQuery} onSearchChange={setSearchQuery} />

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
              onClick={onRetry}
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            {cacheStatus === "stale" && (
              <p className="latest-news-warning" role="status">
                Showing recently cached articles because news sources are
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
                  : searchQuery.trim()
                    ? "No articles match your search. Try another keyword or category."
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
