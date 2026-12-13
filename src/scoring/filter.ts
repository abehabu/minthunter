import type { OpportunityScore } from "./types.js";

export type OpportunityRating =
  | "VERY_HIGH"
  | "HIGH"
  | "MEDIUM"
  | "LOW";

export interface FilterResult {
  accepted: boolean;
  rating: OpportunityRating;
  reason: string;
}

export function filterOpportunity(
  score: OpportunityScore
): FilterResult {
  const value = score.score;

  if (value >= 85) {
    return {
      accepted: true,
      rating: "VERY_HIGH",
      reason: "Exceptional opportunity score"
    };
  }

  if (value >= 70) {
    return {
      accepted: true,
      rating: "HIGH",
      reason: "Strong opportunity score"
    };
  }

  if (value >= 55) {
    return {
      accepted: false,
      rating: "MEDIUM",
      reason: "Interesting, but not strong enough for an immediate alert"
    };
  }

  return {
    accepted: false,
    rating: "LOW",
    reason: "Opportunity score is too low"
  };
}