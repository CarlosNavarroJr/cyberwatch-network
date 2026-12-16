import { useState } from "react";

import ArticleCard from "./ArticleCard";
import NewsCategories from "./NewsCategories";

import { newsArticles } from "../data/newsArticles";
import { ALL_NEWS_CATEGORY } from "../data/categories";

import "./LatestNews.css";

function LatestNews() {
  const [selectedCategory, setSelectedCategory] = useState(ALL_NEWS_CATEGORY);

  const filteredArticles =
    selectedCategory === ALL_NEWS_CATEGORY
      ? newsArticles
      : newsArticles.filter((article) => article.category === selectedCategory);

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

        <p className="latest-news-results" role="status" aria-live="polite">
          Showing {filteredArticles.length} of {newsArticles.length} articles
        </p>

        {filteredArticles.length > 0 ? (
          <div className="latest-news-grid">
            {filteredArticles.map((article) => (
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
