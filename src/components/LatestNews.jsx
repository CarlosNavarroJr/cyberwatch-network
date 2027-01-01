import { useState } from "react";

import ArticleCard from "./ArticleCard";
import NewsCategories from "./NewsCategories";
import NewsSearch from "./NewsSearch";
import PublisherFilter from "./PublisherFilter";
import NewsSort from "./NewsSort";
import LoadMoreButton from "./LoadMoreButton";

import { getPublishers } from "../utils/getPublishers";
import { filterArticles } from "../utils/filterArticles";
import { sortArticles } from "../utils/sortArticles";
import { ARTICLES_PER_PAGE, paginateArticles } from "../utils/paginateArticles";

import "./LatestNews.css";

function LatestNews({ articles, isLoading, error, cacheStatus, onRetry }) {
  const [selectedCategory, setSelectedCategory] = useState("All News");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPublisher, setSelectedPublisher] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [visibleCount, setVisibleCount] = useState(ARTICLES_PER_PAGE);

  const publishers = getPublishers(articles);

  const activePublisher = publishers.includes(selectedPublisher)
    ? selectedPublisher
    : "";

  const filteredArticles = filterArticles(
    articles,
    searchQuery,
    selectedCategory,
    activePublisher,
  );

  const sortedArticles = sortArticles(filteredArticles, sortOrder);

  const { visibleArticles, remainingCount, hasMore, nextBatchSize } =
    paginateArticles(sortedArticles, visibleCount);

  function handleLoadMore() {
    setVisibleCount((currentCount) => currentCount + ARTICLES_PER_PAGE);
  }

  function handleSearchChange(value) {
    setSearchQuery(value);
    setVisibleCount(ARTICLES_PER_PAGE);
  }

  function handleCategoryChange(value) {
    setSelectedCategory(value);
    setVisibleCount(ARTICLES_PER_PAGE);
  }

  function handlePublisherChange(value) {
    setSelectedPublisher(value);
    setVisibleCount(ARTICLES_PER_PAGE);
  }

  function handleSortChange(value) {
    setSortOrder(value);
    setVisibleCount(ARTICLES_PER_PAGE);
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
              developments from trusted publishers.
            </p>
          </div>
        </div>

        <NewsSearch
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
        />

        <div className="latest-news-controls">
          <PublisherFilter
            publishers={publishers}
            selectedPublisher={activePublisher}
            onPublisherChange={handlePublisherChange}
          />

          <NewsSort sortOrder={sortOrder} onSortChange={handleSortChange} />
        </div>

        <NewsCategories
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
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
              Showing {visibleArticles.length} of {filteredArticles.length}{" "}
              matching articles
            </p>

            {filteredArticles.length > 0 ? (
              <>
                <div id="news-article-grid" className="latest-news-grid">
                  {visibleArticles.map((article) => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                </div>

                {hasMore && (
                  <LoadMoreButton
                    remainingCount={remainingCount}
                    nextBatchSize={nextBatchSize}
                    onLoadMore={handleLoadMore}
                  />
                )}
              </>
            ) : (
              <p className="latest-news-empty">
                {articles.length === 0
                  ? "No cybersecurity articles are currently available."
                  : "No articles match your search, publisher, or category. Try changing your filters."}
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default LatestNews;
