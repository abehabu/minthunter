import type { MintOpportunity } from "../analysis/types.js";
import { calculateScore } from "../analysis/scorer.js";

export function createTestOpportunity(): MintOpportunity {
  const opportunity: MintOpportunity = {
    id: "test-001",
    name: "MintHunter Test NFT",
    chain: "Robinhood Chain",

    mintPriceEth: 0,

    maxSupply: 2000,
    minted: 500,
    holders: 250,

    sales24h: 25,
    volume24hEth: 2.5,
    floorPriceEth: 0.02,

    risk: "LOW",
    score: 0,

    source: "test",
    discoveredAt: new Date()
  };

  opportunity.score =
    calculateScore(opportunity);

  return opportunity;
}
