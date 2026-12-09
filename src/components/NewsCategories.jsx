import { newsCategories } from "../data/categories";
import "./NewsCategories.css";

function NewsCategories({ selectedCategory, onCategoryChange }) {
  return (
    <div
      id="categories"
      className="news-categories"
      aria-labelledby="categories-title"
    >
      <div className="news-categories-header">
        <h3 id="categories-title">Browse by Category</h3>

        <p>Choose a cybersecurity topic to explore.</p>
      </div>

      <div
        className="news-categories-list"
        role="group"
        aria-label="Filler news by category"
      >
        {newsCategories.map((category) => (
          <button
            key={category}
            type="button"
            className={`category-button ${
              selectedCategory === category ? "category-button-active" : ""
            }`}
            aria-pressed={selectedCategory === category}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}

export default NewsCategories;
