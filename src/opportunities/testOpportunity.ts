import {
  blockchainClient
} from "../blockchain/client.js";

import {
  runOpportunityPipeline
} from "./pipeline.js";

async function main() {
  console.log(
    "========================================"
  );

  console.log(
    "MINT HUNTER END-TO-END TEST"
  );

  console.log(
    "========================================"
  );

  const latestBlock =
    await blockchainClient.getBlockNumber();

  const scanSize = 20n;

  const fromBlock =
    latestBlock > scanSize
      ? latestBlock - scanSize
      : 0n;

  console.log(
    `Latest block: ${latestBlock}`
  );

  const result =
    await runOpportunityPipeline(
      fromBlock,
      latestBlock
    );

  console.log(
    "\n========================================"
  );

  console.log(
    "OPPORTUNITY RESULTS"
  );

  console.log(
    "========================================"
  );

  console.log(
    `NFTs scanned: ${result.scannedNFTs}`
  );

  console.log(
    `Accepted opportunities: ${result.acceptedOpportunities}`
  );

  if (
    result.opportunities.length === 0
  ) {
    console.log(
      "\nNo opportunities met the alert threshold."
    );

    return;
  }

  for (
    const [index, opportunity]
    of result.opportunities.entries()
  ) {
    console.log(
      "\n----------------------------------------"
    );

    console.log(
      `#${index + 1} ${
        opportunity.name ?? "Unknown NFT"
      }`
    );

    console.log(
      `Contract: ${opportunity.contract}`
    );

    console.log(
      `Symbol: ${
        opportunity.symbol ?? "unknown"
      }`
    );

    console.log(
      `Score: ${opportunity.score}/100`
    );

    console.log(
      `Rating: ${opportunity.rating}`
    );

    console.log(
      `Mints: ${opportunity.mintCount}`
    );

    console.log(
      `Wallets: ${
        opportunity.uniqueRecipients
      }`
    );

    console.log(
      `Transfers: ${
        opportunity.transferCount
      }`
    );

    console.log(
      `Supply: ${
        opportunity.totalSupply?.toString() ??
        "unknown"
      }`
    );

    console.log(
      "Reasons:"
    );

    for (
      const reason
      of opportunity.reasons
    ) {
      console.log(
        `  + ${reason}`
      );
    }

    if (
      opportunity.warnings.length > 0
    ) {
      console.log(
        "Warnings:"
      );

      for (
        const warning
        of opportunity.warnings
      ) {
        console.log(
          `  ! ${warning}`
        );
      }
    }
  }

  console.log(
    "\n========================================"
  );
}

main().catch((error) => {
  console.error(
    "Opportunity pipeline failed:",
    error
  );

  process.exit(1);
});