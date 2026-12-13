export type OpportunityRisk =
  | "LOW"
  | "MEDIUM"
  | "HIGH"
  | "UNKNOWN";

export interface MintOpportunity {
  id: string;

  name: string;

  contractAddress?: string;

  chain: string;

  mintPriceEth: number;

  maxSupply?: number;

  minted?: number;

  holders?: number;

  sales24h?: number;

  volume24hEth?: number;

  floorPriceEth?: number;

  startsAt?: Date;

  endsAt?: Date;

  risk: OpportunityRisk;

  score: number;

  source: string;

  discoveredAt: Date;
}