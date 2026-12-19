import { Router } from "express";
import { getNewsArticles } from "../services/newsService.js";

const router = Router();

router.get("/", (req, res) => {
  const articles = getNewsArticles();

  res.status(200).json({
    success: true,
    count: articles.length,
    articles,
  });
});

export default router;
