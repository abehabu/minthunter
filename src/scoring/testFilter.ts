import {
  filterOpportunity
} from "./filter.js";

const testScores = [
  92,
  82,
  68,
  51
];

console.log("==============================");
console.log("MINT HUNTER FILTER TEST");
console.log("==============================");

for (const score of testScores) {
  const result = filterOpportunity({
    score,
    rating:
      score >= 85
        ? "VERY_HIGH"
        : score >= 70
          ? "HIGH"
          : score >= 55
            ? "MEDIUM"
            : "LOW",
    breakdown: {
      mintActivity: 0,
      walletActivity: 0,
      transferActivity: 0,
      supply: 0,
      freshness: 0
    },
    reasons: [],
    warnings: []
  });

  console.log({
    score,
    ...result
  });
}