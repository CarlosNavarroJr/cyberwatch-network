const categoryRules = [
  {
    name: "Ransomware",
    keywords: [
      /\bransomware\b/i,
      /\bransom demand\b/i,
      /\bdouble extortion\b/i,
    ],
  },
  {
    name: "Data Breaches",
    keywords: [
      /\bdata breach(es)?\b/i,
      /\bdata leak(s)?\b/i,
      /\bleaked records\b/i,
      /\bexposed customer data\b/i,
    ],
  },
  {
    name: "Vulnerabilities",
    keywords: [
      /\bvulnerabilit(y|ies)\b/i,
      /\bzero.day\b/i,
      /\bCVE-\d{4}-\d{4,}\b/i,
      /\bsecurity patch(es)?\b/i,
    ],
  },
  {
    name: "Malware",
    keywords: [
      /\bmalware\b/i,
      /\btrojan(s)?\b/i,
      /\bspyware\b/i,
      /\bbotnet(s)?\b/i,
      /\bmalicious software\b/i,
    ],
  },
  {
    name: "Cloud Security",
    keywords: [
      /\bcloud security\b/i,
      /\bcloud misconfiguration(s)?\b/i,
      /\bexposed cloud storage\b/i,
      /\bAWS security\b/i,
      /\bAzure security\b/i,
    ],
  },
  {
    name: "Threat Intelligence",
    keywords: [
      /\bthreat intelligence\b/i,
      /\bthreat actor(s)?\b/i,
      /\bAPT\d+\b/i,
      /\bcyber espionage\b/i,
      /\bthreat campaign(s)?\b/i,
    ],
  },
];

export function categorizeArticle(article) {
  const text = [article.title || "", article.description || ""].join(" ");

  for (const rule of categoryRules) {
    if (rule.keywords.some((keyword) => keyword.test(text))) {
      return rule.name;
    }
  }

  return "Uncategorized";
}
