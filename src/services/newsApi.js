const NEWS_API_URL = "/api/news";

export async function fetchNewsArticles(signal) {
  const response = await fetch(NEWS_API_URL, {
    signal,
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Unable to retrieve news (HTTP ${response.status})`);
  }

  const data = await response.json();

  if (data.success !== true || !Array.isArray(data.articles)) {
    throw new Error("Unexpected news API response");
  }

  return data;
}
