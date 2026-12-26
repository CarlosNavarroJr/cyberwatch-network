import process from "node:process";
import app from "./app.js";

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`CyberWatchNetwork API running on ${PORT}`);
});
