import {
  type Address
} from "viem";

import {
  analyzeNFTActivity
} from "./activity.js";

import {
  getRecentNFTTransfers
} from "./events.js";

const contracts: Address[] = [
  "0xb8933bcce43c811bc7bbf7e1a38e010a66722fb9",
  "0x48e1d1cda586531bc2299c289d5d73c6ad979d34"
];

const TEST_FROM_BLOCK = 50290482n;
const TEST_TO_BLOCK = 50290502n;

async function main() {

  const fromBlock =
    TEST_FROM_BLOCK;

  const latestBlock =
    TEST_TO_BLOCK;

  console.log(
    `Analyzing blocks ${fromBlock} → ${latestBlock}`
  );

  console.log(
    `Historical test window: ${
      latestBlock - fromBlock + 1n
    } blocks`
  );

  console.log(
    "\nCollecting events once..."
  );

  const events =
    await getRecentNFTTransfers(
      fromBlock,
      latestBlock
    );

  console.log(
    `Events collected: ${events.length}`
  );

  for (const address of contracts) {

    console.log(
      `\nAnalyzing ${address}...`
    );

    const result =
      analyzeNFTActivity(
        address,
        events
      );

    console.log({
      ...result,

      firstMintBlock:
        result.firstMintBlock?.toString() ?? null,

      lastMintBlock:
        result.lastMintBlock?.toString() ?? null
    });
  }
}

main().catch((error) => {

  console.error(
    "Activity analysis failed:",
    error
  );

  process.exit(1);
});