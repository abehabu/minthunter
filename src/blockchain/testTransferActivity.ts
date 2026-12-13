import type { Address } from "viem";

import {
  getRecentNFTTransfers
} from "./events.js";

import {
  analyzeNFTActivity
} from "./activity.js";

async function main() {
  const contract =
    "0x0bd7d308f8e1639fab988df18a8011f41eacad73" as Address;

  const fromBlock = 50290482n;
  const toBlock = 50290502n;

  console.log(
    "=============================="
  );

  console.log(
    "MINT HUNTER TRANSFER ACTIVITY TEST"
  );

  console.log(
    "=============================="
  );

  console.log(
    `Contract: ${contract}`
  );

  console.log(
    `Blocks: ${fromBlock} → ${toBlock}`
  );

  console.log(
    "\nCollecting ERC-721 Transfer events..."
  );

  const events =
    await getRecentNFTTransfers(
      fromBlock,
      toBlock
    );

  console.log(
    `Events collected: ${events.length}`
  );

  const activity =
    analyzeNFTActivity(
      contract,
      events
    );

  console.log(
    "\n=============================="
  );

  console.log(
    "ACTIVITY RESULT"
  );

  console.log(
    "=============================="
  );

  console.log({
    contract:
      activity.contract,

    mintCount:
      activity.mintCount,

    transferCount:
      activity.transferCount,

    uniqueRecipients:
      activity.uniqueRecipients,

    firstMintBlock:
      activity.firstMintBlock?.toString() ??
      null,

    lastMintBlock:
      activity.lastMintBlock?.toString() ??
      null
  });

  console.log(
    "=============================="
  );
}

main().catch((error) => {
  console.error(
    "Transfer activity test failed:",
    error
  );

  process.exit(1);
});