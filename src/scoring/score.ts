import {
  NFTOpportunityInput,
  OpportunityScore
} from "./types.js";

export function calculateOpportunityScore(
  input: NFTOpportunityInput
): OpportunityScore {
  let mintActivity = 0;
  let walletActivity = 0;
  let transferActivity = 0;
  let supply = 0;
  let freshness = 0;

  const reasons: string[] = [];
  const warnings: string[] = [];

  /*
   * 1. Mint activity
   */

  if (input.mintCount >= 100) {
    mintActivity = 25;
    reasons.push("Very strong mint activity");
  } else if (input.mintCount >= 50) {
    mintActivity = 20;
    reasons.push("Strong mint activity");
  } else if (input.mintCount >= 20) {
    mintActivity = 15;
    reasons.push("Moderate mint activity");
  } else if (input.mintCount >= 5) {
    mintActivity = 10;
  } else if (input.mintCount > 0) {
    mintActivity = 5;
  } else {
    warnings.push("No recent mint activity");
  }

  /*
   * 2. Unique wallet activity
   */

  if (input.uniqueRecipients >= 100) {
    walletActivity = 25;
    reasons.push("Large number of unique wallets");
  } else if (input.uniqueRecipients >= 50) {
    walletActivity = 20;
    reasons.push("Strong wallet participation");
  } else if (input.uniqueRecipients >= 20) {
    walletActivity = 15;
    reasons.push("Good wallet participation");
  } else if (input.uniqueRecipients >= 5) {
    walletActivity = 10;
  } else if (input.uniqueRecipients > 0) {
    walletActivity = 5;
  } else {
    warnings.push("Very low wallet participation");
  }

  /*
   * 3. Transfer activity
   */

  if (input.transferCount >= 100) {
    transferActivity = 20;
    reasons.push("High transfer activity");
  } else if (input.transferCount >= 50) {
    transferActivity = 15;
    reasons.push("Strong transfer activity");
  } else if (input.transferCount >= 20) {
    transferActivity = 10;
  } else if (input.transferCount > 0) {
    transferActivity = 5;
  } else {
    warnings.push("No secondary transfer activity detected");
  }

  /*
   * 4. Supply
   */

  if (input.totalSupply === null) {
  supply = 0;
  warnings.push("Total supply is unknown");
} else if (input.totalSupply <= 100n) {
  supply = 15;
  reasons.push("Very limited collection supply");
} else if (input.totalSupply <= 1000n) {
  supply = 12;
  reasons.push("Limited collection supply");
} else if (input.totalSupply <= 10000n) {
  supply = 8;
} else {
  supply = 4;
}

  /*
   * 5. Freshness
   */

  if (
    input.firstMintBlock !== null &&
    input.lastMintBlock !== null
  ) {
    const mintRange =
      input.lastMintBlock -
      input.firstMintBlock;

    if (mintRange <= 10n) {
      freshness = 15;
      reasons.push("Mint activity is highly concentrated");
    } else if (mintRange <= 100n) {
      freshness = 12;
    } else if (mintRange <= 1000n) {
      freshness = 8;
    } else {
      freshness = 4;
    }
  } else {
    warnings.push("Mint timing could not be determined");
  }

  /*
   * Calculate total score
   */

  const score =
    mintActivity +
    walletActivity +
    transferActivity +
    supply +
    freshness;

  let rating: "LOW" | "MEDIUM" | "HIGH" | "VERY_HIGH";

  if (score >= 85) {
  rating = "VERY_HIGH";
} else if (score >= 70) {
  rating = "HIGH";
} else if (score >= 40) {
  rating = "MEDIUM";
} else {
  rating = "LOW";
}

  return {
    score,
    rating,

    breakdown: {
      mintActivity,
      walletActivity,
      transferActivity,
      supply,
      freshness
    },

    reasons,
    warnings
  };
}