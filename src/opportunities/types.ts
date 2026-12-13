import type { Address } from "viem";

export type OpportunityRating =
  | "VERY_HIGH"
  | "HIGH"
  | "MEDIUM"
  | "LOW";

export interface Opportunity {
  contract: Address;

  name: string | null;
  symbol: string | null;

  mintCount: number;
  uniqueRecipients: number;
  transferCount: number;

  firstMintBlock: bigint | null;
  lastMintBlock: bigint | null;

  totalSupply: bigint | null;

  score: number;
  rating: OpportunityRating;

  reasons: string[];
  warnings: string[];

  detectedAt: Date;
}