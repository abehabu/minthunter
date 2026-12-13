import type { Address } from "viem";

import {
  discoverNFTs
} from "./nftDiscovery.js";

import {
  blockchainClient
} from "../blockchain/client.js";

const contract =
  "0x2d8397bf846d2dad6122c1bf1d308d7883fb3a3b" as Address;

async function main() {
  const latestBlock =
    await blockchainClient.getBlockNumber();

  const fromBlock =
    latestBlock > 100n
      ? latestBlock - 100n
      : 0n;

  console.log(
    "=============================="
  );

  console.log(
    "MINT HUNTER KNOWN NFT TEST"
  );

  console.log(
    "=============================="
  );

  console.log(
    `Target: ${contract}`
  );

  console.log(
    `Blocks: ${fromBlock} → ${latestBlock}`
  );

  const nfts =
    await discoverNFTs(
      fromBlock,
      latestBlock
    );

  const found =
    nfts.find(
      (nft) =>
        nft.contract.toLowerCase() ===
        contract.toLowerCase()
    );

  console.log(
    "\n=============================="
  );

  if (!found) {
    console.log(
      "Hoardlings was not detected in this window."
    );

    console.log(
      "This may simply mean there were no recent mints."
    );
  } else {
    console.log(
      "KNOWN NFT FOUND"
    );

    console.log({
      contract: found.contract,
      name: found.name,
      symbol: found.symbol,
      mintCount: found.mintCount,
      uniqueRecipients:
        found.uniqueRecipients,
      transferCount:
        found.transferCount,
      totalSupply:
        found.totalSupply?.toString() ?? null,
      firstMintBlock:
        found.firstMintBlock?.toString() ?? null,
      lastMintBlock:
        found.lastMintBlock?.toString() ?? null
    });
  }

  console.log(
    "=============================="
  );
}

main().catch((error) => {
  console.error(
    "Known NFT test failed:",
    error
  );

  process.exit(1);
});
