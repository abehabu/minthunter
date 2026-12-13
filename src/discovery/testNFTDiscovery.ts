import {
  blockchainClient
} from "../blockchain/client.js";

import {
  discoverNFTs
} from "./nftDiscovery.js";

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
    "MINT HUNTER NFT DISCOVERY TEST"
  );

  console.log(
    "=============================="
  );

  const nfts =
    await discoverNFTs(
      fromBlock,
      latestBlock
    );

  console.log(
    "\n=============================="
  );

  console.log(
    `NFTs discovered: ${nfts.length}`
  );

  for (const nft of nfts) {
    console.log("\nNFT:");

    console.log({
      contract: nft.contract,

      name:
        nft.name,

      symbol:
        nft.symbol,

      totalSupply:
        nft.totalSupply?.toString() ?? null,

      mintCount:
        nft.mintCount,

      transferCount:
        nft.transferCount,

      uniqueRecipients:
        nft.uniqueRecipients,

      firstMintBlock:
        nft.firstMintBlock?.toString() ?? null,

      lastMintBlock:
        nft.lastMintBlock?.toString() ?? null,

      transferEvents:
        nft.transferEvents.length
    });
  }
}

main().catch((error) => {
  console.error(
    "NFT discovery test failed:",
    error
  );

  process.exit(1);
});