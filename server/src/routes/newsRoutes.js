import { Router } from "express";
import { getNewsArticles } from "../services/newsService.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const result = await getNewsArticles();

    if (result.allFailed) {
      return res.status(502).json({
        success: false,
        message: "All cybersecurity news sources are unavailable.",
        count: 0,
        articles: [],
        sources: result.sources,
        cache: result.cache,
      });
    }

    return res.status(200).json({
      success: true,
      count: result.articles.length,
      articles: result.articles,
      sources: result.sources,
      cache: result.cache,
    });
  } catch (error) {
    console.error("News aggregation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to process cybersecurity news.",
      count: 0,
      articles: [],
    });
  }
});

export default router;
