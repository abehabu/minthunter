import {
  getRecentNFTTransfers
} from "./events.js";

async function main() {
  const fromBlock = 50290482n;
  const toBlock = 50290502n;

  console.log(
    "=============================="
  );

  console.log(
    "MINT HUNTER EVENT TEST"
  );

  console.log(
    "=============================="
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
    `\nTotal events: ${events.length}`
  );

  const ZERO_ADDRESS =
    "0x0000000000000000000000000000000000000000";

  const mints =
    events.filter(
      (event) =>
        event.from.toLowerCase() ===
        ZERO_ADDRESS
    );

  const transfers =
    events.filter(
      (event) =>
        event.from.toLowerCase() !==
        ZERO_ADDRESS
    );

  console.log(
    `Mint events: ${mints.length}`
  );

  console.log(
    `Transfer events: ${transfers.length}`
  );

  const contracts =
    new Map<
      string,
      {
        mints: number;
        transfers: number;
      }
    >();

  for (const event of events) {
    const address =
      event.contractAddress.toLowerCase();

    if (!contracts.has(address)) {
      contracts.set(
        address,
        {
          mints: 0,
          transfers: 0
        }
      );
    }

    const activity =
      contracts.get(address)!;

    if (
      event.from.toLowerCase() ===
      ZERO_ADDRESS
    ) {
      activity.mints++;
    } else {
      activity.transfers++;
    }
  }

  const activeContracts =
    [...contracts.entries()]
      .filter(
        ([, activity]) =>
          activity.mints > 0 &&
          activity.transfers > 0
      );

  console.log(
    "\n=============================="
  );

  console.log(
    "CONTRACTS WITH MINT + TRANSFER ACTIVITY"
  );

  console.log(
    "=============================="
  );

  console.log(
    `Found: ${activeContracts.length}`
  );

  for (
    const [
      contract,
      activity
    ] of activeContracts.slice(0, 20)
  ) {
    console.log({
      contract,
      mintCount:
        activity.mints,
      transferCount:
        activity.transfers
    });
  }
}

main().catch((error) => {
  console.error(
    "Event test failed:",
    error
  );

  process.exit(1);
});