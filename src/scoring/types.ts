export interface NFTOpportunityInput {
  mintCount: number;
  uniqueRecipients: number;

  firstMintBlock: bigint | null;
  lastMintBlock: bigint | null;

  totalSupply: bigint | null;

  contractAgeBlocks: bigint | null;

  transferCount: number;
}

export interface OpportunityScore {
  score: number;
  rating: "LOW" | "MEDIUM" | "HIGH" | "VERY_HIGH";

  breakdown: {
    mintActivity: number;
    walletActivity: number;
    transferActivity: number;
    supply: number;
    freshness: number;
  };

  reasons: string[];
  warnings: string[];
}