import {
  type Address
} from "viem";

import {
  blockchainClient
} from "./client.js";

import {
  inspectNFTContract
} from "./nft.js";

const contracts: Address[] = [
  "0x73991a25c818bf1f1128deaab1492d45638de0d3",
  "0x58daec3116aae6d93017baaea7749052e8a04fa7",
  "0xb8933bcce43c811bc7bbf7e1a38e010a66722fb9",
  "0x48e1d1cda586531bc2299c289d5d73c6ad979d34"
];

async function main() {
  for (const address of contracts) {
    console.log(
      `\nInspecting ${address}...`
    );

    const info =
      await inspectNFTContract(
        blockchainClient,
        address
      );

    console.log(info);
  }
}

main().catch((error) => {
  console.error(
    "NFT inspection failed:",
    error
  );

  process.exit(1);
});
