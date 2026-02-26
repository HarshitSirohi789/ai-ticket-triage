const rules = require("../config/rules");

function analyzeTicket(message) {
  const text = message.toLowerCase();
  let category = "Other";
  let matchCount = 0;
  let keywords = [];

  for (let cat in rules.categories) {
    const words = rules.categories[cat];
    const matches = words.filter(w => text.includes(w));

    if (matches.length > matchCount) {
      matchCount = matches.length;
      category = cat;
      keywords = matches;
    }
  }

  // Custom Security Rule
  if (text.includes("hacked") || text.includes("security")) {
    category = "Security";
    return {
      category,
      priority: "P0",
      keywords: ["security"],
      confidence: 1
    };
  }

  const urgent = rules.urgencyWords.some(w => text.includes(w));

  let priority = "P3";
  if (urgent && category === "Technical") priority = "P0";
  else if (urgent) priority = "P1";
  else if (matchCount > 1) priority = "P2";

  const confidence = Math.min(1, matchCount / 3);

  return { category, priority, keywords, confidence };
}

module.exports = analyzeTicket;