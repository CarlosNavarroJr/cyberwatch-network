const response = await fetch("http://localhost:4000/api/news");

const data = await response.json();

if (!response.ok) {
  throw new Error(data.message);
}

const counts = {};

for (const article of data.articles) {
  counts[article.category] = (counts[article.category] || 0) + 1;
}

console.table(counts);
console.log("Total articles:", data.count);
console.log("Cache:", data.cache);
