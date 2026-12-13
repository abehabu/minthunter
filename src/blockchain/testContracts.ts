import {
  classifyContract
} from "./contracts.js";

import {
  blockchainClient
} from "./client.js";

const contracts = [
  "0x0bd7d308f8e1639fab988df18a8011f41eacad73"
] as const;

async function main() {
  for (const address of contracts) {
    console.log(
      `\nClassifying ${address}...`
    );

    const result =
      await classifyContract(
        blockchainClient,
        address
      );

    console.log(result);
  }
}

main().catch((error) => {
  console.error(
    "Contract classification failed:",
    error
  );

  process.exit(1);
});
