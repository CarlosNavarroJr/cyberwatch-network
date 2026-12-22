import { Router } from "express";
import { getNewsArticles } from "../services/newsService.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const articles = await getNewsArticles();

    res.status(200).json({
      success: true,
      count: articles.length,
      articles,
    });
  } catch (error) {
    console.error("RSS news fetch failed:", error.message);

    res.status(502).json({
      success: false,
      message: "Unable to retrieve cybersecurity news.",
      count: 0,
      articles: [],
    });
  }
});

export default router;
