const FRESH_TTL_MS = 10 * 60 * 1000;
const MAX_STALE_MS = 60 * 60 * 1000;

let cachedResult = null;
let lastUpdatedAt = 0;
let inFlightRequest = null;

function getCacheAgeSeconds() {
  return Math.floor((Date.now() - lastUpdatedAt) / 1000);
}

export async function getCachedNews(loadNews) {
  const now = Date.now();

  if (cachedResult && now - lastUpdatedAt < FRESH_TTL_MS) {
    return {
      ...cachedResult,
      cache: {
        status: "fresh",
        ageSeconds: getCacheAgeSeconds(),
      },
    };
  }

  if (inFlightRequest) {
    return inFlightRequest;
  }

  inFlightRequest = (async () => {
    try {
      const result = await loadNews();

      if (result.allFailed) {
        const cacheAge = Date.now() - lastUpdatedAt;

        if (cachedResult && cacheAge < MAX_STALE_MS) {
          return {
            ...cachedResult,
            sources: result.sources,
            allFailed: false,
            cache: {
              status: "stale",
              ageSeconds: getCacheAgeSeconds(),
            },
          };
        }

        return {
          ...result,
          cache: {
            status: "unavailable",
            ageSeconds: null,
          },
        };
      }

      cachedResult = result;
      lastUpdatedAt = Date.now();

      return {
        ...result,
        cache: {
          status: "refreshed",
          ageSeconds: 0,
        },
      };
    } finally {
      inFlightRequest = null;
    }
  })();

  return inFlightRequest;
}
