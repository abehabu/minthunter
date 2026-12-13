import type { Address } from "viem";

import {
  discoverNFTs
} from "../discovery/nftDiscovery.js";

import {
  calculateOpportunityScore
} from "./score.js";

import {
  filterOpportunity
} from "./filter.js";

import {
  blockchainClient
} from "../blockchain/client.js";

async function main() {
  const latestBlock =
    await blockchainClient.getBlockNumber();

  const fromBlock =
    latestBlock > 20n
      ? latestBlock - 20n
      : 0n;

  console.log(
    "=============================="
  );

  console.log(
    "MINT HUNTER REAL OPPORTUNITY TEST"
  );

  console.log(
    "=============================="
  );

  const nfts =
    await discoverNFTs(
      fromBlock,
      latestBlock
    );

  for (const nft of nfts) {
    const input = {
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
    };
    console.log(
  `Mints: ${nft.mintCount}`
);
console.log(
  `Transfers: ${nft.transferCount}`
);

    const score =
      calculateOpportunityScore(
        input
      );

    const filter =
      filterOpportunity(
        score
      );

    console.log(
      "\n=============================="
    );

    console.log(
      `NFT: ${nft.name ?? "Unknown"}`
    );

    console.log(
      `Contract: ${nft.contract}`
    );

    console.log(
      `Mints: ${nft.mintCount}`
    );

    console.log(
      `Wallets: ${nft.uniqueRecipients}`
    );

    console.log(
      `Supply: ${
        nft.totalSupply?.toString() ??
        "unknown"
      }`
    );

    console.log(
      `Score: ${score.score}/100`
    );

    console.log(
      `Rating: ${score.rating}`
    );

    console.log(
      "Breakdown:",
      score.breakdown
    );

    console.log(
      "Reasons:",
      score.reasons
    );

    console.log(
      "Warnings:",
      score.warnings
    );

    console.log(
      "Filter:",
      filter
    );
  }
}

main().catch((error) => {
  console.error(
    "Real opportunity test failed:",
    error
  );

  process.exit(1);
});
