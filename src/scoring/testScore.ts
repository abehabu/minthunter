import {
  calculateOpportunityScore
} from "./score.js";

const testOpportunity = {
  mintCount: 75,
  uniqueRecipients: 52,

  firstMintBlock: 50290495n,
  lastMintBlock: 50290495n,

  totalSupply: 500n,

  contractAgeBlocks: 100n,

  transferCount: 63
};

const result =
  calculateOpportunityScore(
    testOpportunity
  );

console.log("\n==============================");
console.log("MINT HUNTER OPPORTUNITY TEST");
console.log("==============================");

console.log(
  `Score: ${result.score}/100`
);

console.log(
  `Rating: ${result.rating}`
);

console.log("\nBreakdown:");

console.log(
  `Mint activity: ${result.breakdown.mintActivity}/25`
);

console.log(
  `Wallet activity: ${result.breakdown.walletActivity}/25`
);

console.log(
  `Transfer activity: ${result.breakdown.transferActivity}/20`
);

console.log(
  `Supply: ${result.breakdown.supply}/15`
);

console.log(
  `Freshness: ${result.breakdown.freshness}/15`
);

console.log("\nReasons:");

for (const reason of result.reasons) {
  console.log(`+ ${reason}`);
}

console.log("\nWarnings:");

for (const warning of result.warnings) {
  console.log(`- ${warning}`);
}