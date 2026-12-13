import {
  parseAbiItem,
  type Address
} from "viem";

import { blockchainClient } from "./client.js";

export const ERC721_TRANSFER_EVENT =
  parseAbiItem(
    "event Transfer(address indexed from, address indexed to, uint256 indexed tokenId)"
  );

const ZERO_ADDRESS =
  "0x0000000000000000000000000000000000000000";

const MAX_BLOCK_RANGE = 10n;

export interface NFTTransferEvent {
  contractAddress: Address;
  transactionHash: string;
  blockNumber: bigint;
  tokenId: string;
  from: Address;
  to: Address;
}

export async function getRecentNFTTransfers(
  fromBlock: bigint,
  toBlock: bigint
): Promise<NFTTransferEvent[]> {
  const events: NFTTransferEvent[] = [];

  let currentFrom = fromBlock;

  while (currentFrom <= toBlock) {
    const currentTo =
      currentFrom + MAX_BLOCK_RANGE - 1n <= toBlock
        ? currentFrom + MAX_BLOCK_RANGE - 1n
        : toBlock;

    console.log(
      `[Events] Scanning ${currentFrom} → ${currentTo}`
    );

    const logs =
      await blockchainClient.getLogs({
        event: ERC721_TRANSFER_EVENT,
        fromBlock: currentFrom,
        toBlock: currentTo
      });

    for (const log of logs) {
      if (
        !log.args.from ||
        !log.args.to ||
        log.args.tokenId === undefined
      ) {
        continue;
      }

      events.push({
        contractAddress:
          log.address,

        transactionHash:
          log.transactionHash ?? "",

        blockNumber:
          log.blockNumber,

        tokenId:
          log.args.tokenId.toString(),

        from:
          log.args.from,

        to:
          log.args.to
      });
    }

    currentFrom =
      currentTo + 1n;
  }

  return events;
}

export function isNFTMint(
  event: NFTTransferEvent
): boolean {
  return (
    event.from.toLowerCase() ===
    ZERO_ADDRESS
  );
}

export function isNFTTransfer(
  event: NFTTransferEvent
): boolean {
  return !isNFTMint(event);
}