import {
  discoverNFTs,
  type DiscoveredNFT
} from "../discovery/nftDiscovery.js";

import {
  calculateOpportunityScore
} from "../scoring/score.js";

import {
  filterOpportunity
} from "../scoring/filter.js";

import type {
  Opportunity
} from "./types.js";

export interface PipelineResult {
  scannedNFTs: number;
  acceptedOpportunities: number;
  opportunities: Opportunity[];
}

function scoreNFT(
  nft: DiscoveredNFT
): Opportunity | null {
  const score =
    calculateOpportunityScore({
      mintCount:
        nft.mintCount,

      uniqueRecipients:
        nft.uniqueRecipients,

      firstMintBlock:
        nft.firstMintBlock,

      lastMintBlock:
        nft.lastMintBlock,

      totalSupply:
        nft.totalSupply,

      contractAgeBlocks:
        null,

      transferCount:
        nft.transferCount
    });

  const filter =
    filterOpportunity(score);

  if (!filter.accepted) {
    return null;
  }

  return {
    contract:
      nft.contract,

    name:
      nft.name,

    symbol:
      nft.symbol,

    mintCount:
      nft.mintCount,

    uniqueRecipients:
      nft.uniqueRecipients,

    transferCount:
      nft.transferCount,

    firstMintBlock:
      nft.firstMintBlock,

    lastMintBlock:
      nft.lastMintBlock,

    totalSupply:
      nft.totalSupply,

    score:
      score.score,

    rating:
      score.rating,

    reasons:
      score.reasons,

    warnings:
      score.warnings,

    detectedAt:
      new Date()
  };
}

export async function runOpportunityPipeline(
  fromBlock: bigint,
  toBlock: bigint
): Promise<PipelineResult> {
  console.log(
    "\n========================================"
  );

  console.log(
    "MINT HUNTER OPPORTUNITY PIPELINE"
  );

  console.log(
    "========================================"
  );

  console.log(
    `Scanning blocks: ${fromBlock} → ${toBlock}`
  );

  const nfts =
    await discoverNFTs(
      fromBlock,
      toBlock
    );

  console.log(
    `\nNFTs discovered: ${nfts.length}`
  );

  const opportunities: Opportunity[] = [];

  for (const nft of nfts) {
    const opportunity =
      scoreNFT(nft);

    if (opportunity === null) {
      continue;
    }

    opportunities.push(
      opportunity
    );
  }

  opportunities.sort(
    (a, b) =>
      b.score - a.score
  );

  console.log(
    `Opportunities accepted: ${opportunities.length}`
  );

  return {
    scannedNFTs:
      nfts.length,

    acceptedOpportunities:
      opportunities.length,

    opportunities
  };
}