import type { Address } from "viem";

import {
  blockchainClient
} from "../blockchain/client.js";

import {
  getRecentNFTTransfers,
  type NFTTransferEvent
} from "../blockchain/events.js";

import {
  classifyContract
} from "../blockchain/contracts.js";

import {
  inspectNFTContract
} from "../blockchain/nft.js";

import {
  analyzeNFTActivity
} from "../blockchain/activity.js";

import {
  isExcludedContract
} from "./exclusions.js";

export interface DiscoveredNFT {
  contract: Address;

  name: string | null;
  symbol: string | null;
  totalSupply: bigint | null;

  mintCount: number;
  transferCount: number;
  uniqueRecipients: number;

  firstMintBlock: bigint | null;
  lastMintBlock: bigint | null;

  transferEvents: NFTTransferEvent[];
}

export async function discoverNFTs(
  fromBlock: bigint,
  toBlock: bigint
): Promise<DiscoveredNFT[]> {
  console.log(
    `[Discovery] Scanning blocks ${fromBlock} → ${toBlock}`
  );

  const events =
    await getRecentNFTTransfers(
      fromBlock,
      toBlock
    );

  console.log(
    `[Discovery] Transfer events found: ${events.length}`
  );

  if (events.length === 0) {
    return [];
  }

  const uniqueContracts =
    [
      ...new Set(
        events.map(
          (event) =>
            event.contractAddress.toLowerCase()
        )
      )
    ] as Address[];

  console.log(
    `[Discovery] Unique contracts: ${uniqueContracts.length}`
  );

  const discovered: DiscoveredNFT[] = [];

  for (const contract of uniqueContracts) {
    console.log(
      `\n[Discovery] Checking ${contract}`
    );

    if (isExcludedContract(contract)) {
      console.log(
        `[Discovery] Skipping ${contract} → excluded infrastructure contract`
      );

      continue;
    }

    /*
     * Get all Transfer events belonging to
     * this contract.
     */
    const contractEvents =
      events.filter(
        (event) =>
          event.contractAddress.toLowerCase() ===
          contract.toLowerCase()
      );

    /*
     * Use an observed token ID for the
     * ownerOf() ERC-721 fallback check.
     */
    const observedTokenId =
      contractEvents[0]?.tokenId;

    const classification =
      await classifyContract(
        blockchainClient,
        contract,
        observedTokenId
      );

    if (
      classification.standard !==
      "ERC-721"
    ) {
      console.log(
        `[Discovery] Skipping ${contract} → ${classification.standard}`
      );

      continue;
    }

    const metadata =
      await inspectNFTContract(
        blockchainClient,
        contract
      );

    const activity =
      analyzeNFTActivity(
        contract,
        contractEvents
      );

    discovered.push({
      contract,

      name:
        metadata.name,

      symbol:
        metadata.symbol,

      totalSupply:
        metadata.totalSupply !== null
          ? BigInt(metadata.totalSupply)
          : null,

      mintCount:
        activity.mintCount,

      transferCount:
        activity.transferCount,

      uniqueRecipients:
        activity.uniqueRecipients,

      firstMintBlock:
        activity.firstMintBlock,

      lastMintBlock:
        activity.lastMintBlock,

      transferEvents:
        contractEvents
    });

    console.log(
      `[Discovery] NFT found: ${
        metadata.name ?? "Unknown"
      } (${contract})`
    );

    console.log(
      `[Discovery] Mints: ${activity.mintCount}`
    );

    console.log(
      `[Discovery] Transfers: ${activity.transferCount}`
    );

    console.log(
      `[Discovery] Wallets: ${activity.uniqueRecipients}`
    );

    console.log(
      `[Discovery] Supply: ${
        metadata.totalSupply ?? "unknown"
      }`
    );
  }

  return discovered;
}
