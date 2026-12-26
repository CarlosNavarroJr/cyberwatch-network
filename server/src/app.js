import express from "express";
import newsRoutes from "./routes/newsRoutes.js";

const app = express();

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "CyberWatchNetwork API",
  });
});

app.use("/api/news", newsRoutes);

export default app;
