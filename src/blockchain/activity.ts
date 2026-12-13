import type { Address } from "viem";

import {
  type NFTTransferEvent,
  isNFTMint,
  isNFTTransfer
} from "./events.js";

export interface NFTActivity {
  contract: Address;

  mintCount: number;
  transferCount: number;
  uniqueRecipients: number;

  firstMintBlock: bigint | null;
  lastMintBlock: bigint | null;
}

export function analyzeNFTActivity(
  address: Address,
  events: NFTTransferEvent[]
): NFTActivity {
  let mintCount = 0;
  let transferCount = 0;

  const recipients =
    new Set<string>();

  let firstMintBlock: bigint | null = null;
  let lastMintBlock: bigint | null = null;

  for (const event of events) {
    if (
      event.contractAddress.toLowerCase() !==
      address.toLowerCase()
    ) {
      continue;
    }

    if (isNFTMint(event)) {
      mintCount++;

      recipients.add(
        event.to.toLowerCase()
      );

      if (
        firstMintBlock === null ||
        event.blockNumber < firstMintBlock
      ) {
        firstMintBlock =
          event.blockNumber;
      }

      if (
        lastMintBlock === null ||
        event.blockNumber > lastMintBlock
      ) {
        lastMintBlock =
          event.blockNumber;
      }

      continue;
    }

    if (isNFTTransfer(event)) {
      transferCount++;
    }
  }

  return {
    contract: address,

    mintCount,
    transferCount,
    uniqueRecipients:
      recipients.size,

    firstMintBlock,
    lastMintBlock
  };
}