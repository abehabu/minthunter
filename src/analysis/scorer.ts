import type { MintOpportunity } from "./types.js";

export function calculateScore(
  opportunity: MintOpportunity
): number {
  let score = 0;

  // Free mint
  if (opportunity.mintPriceEth === 0) {
    score += 20;
  }

  // Small or limited supply
  if (
    opportunity.maxSupply !== undefined &&
    opportunity.maxSupply <= 5000
  ) {
    score += 15;
  }

  // Existing sales activity
  if (
    opportunity.sales24h !== undefined &&
    opportunity.sales24h >= 10
  ) {
    score += 15;
  }

  // Trading volume
  if (
    opportunity.volume24hEth !== undefined &&
    opportunity.volume24hEth >= 1
  ) {
    score += 15;
  }

  // Floor above zero
  if (
    opportunity.floorPriceEth !== undefined &&
    opportunity.floorPriceEth > 0
  ) {
    score += 15;
  }

  // Holder distribution
  if (
    opportunity.holders !== undefined &&
    opportunity.holders >= 100
  ) {
    score += 10;
  }

  return Math.min(score, 100);
}