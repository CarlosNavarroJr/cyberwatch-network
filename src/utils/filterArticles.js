export function filterArticles(
  articles,
  searchQuery = "",
  selectedCategory = "All News",
) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return articles.filter((article) => {
    const matchesCategory =
      selectedCategory === "All News" || article.category === selectedCategory;

    const searchableFields = [
      article.title,
      article.description,
      article.category,
      article.source,
    ];

    const matchSearch =
      normalizedQuery === "" ||
      searchableFields.some(
        (field) =>
          typeof field === "string" &&
          field.toLowerCase().includes(normalizedQuery),
      );

    return matchesCategory && matchSearch;
  });
}
