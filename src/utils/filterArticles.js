export function filterArticles(
  articles,
  searchQuery = "",
  selectedCategory = "All News",
  selectedPublisher = "",
) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return articles.filter((article) => {
    const matchesCategory =
      selectedCategory === "All News" || article.category === selectedCategory;

    const matchesPublisher =
      !selectedPublisher || article.source?.trim() === selectedPublisher;

    const searchableFields = [
      article.title,
      article.description,
      article.category,
      article.source,
    ];

    const matchesSearch =
      normalizedQuery === "" ||
      searchableFields.some(
        (field) =>
          typeof field === "string" &&
          field.toLowerCase().includes(normalizedQuery),
      );

    return matchesCategory && matchesPublisher && matchesSearch;
  });
}
