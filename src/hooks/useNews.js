import { useEffect, useState } from "react";
import { fetchNewsArticles } from "../services/newsApi";

export function useNews() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cacheStatus, setCacheStatus] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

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

        setArticles([]);
        setCacheStatus(null);
        setError(
          err instanceof Error ? err.message : "Unable to retrieve news.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadNews();

    return () => controller.abort();
  }, [retryCount]);

  function retry() {
    setRetryCount((count) => count + 1);
  }

  return {
    articles,
    isLoading,
    error,
    cacheStatus,
    retry,
  };
}
