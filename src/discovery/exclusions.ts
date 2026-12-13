import type { Address } from "viem";

const EXCLUDED_CONTRACTS = new Set<string>([
  // Uniswap v4 Position Manager NFT
  "0x58daec3116aae6d93017baaea7749052e8a04fa7",

  // Uniswap V3 Positions NFT
  "0x73991a25c818bf1f1128deaab1492d45638de0d3",

  // More infrastructure contracts can be added later.
]);

export function isExcludedContract(
  address: Address
): boolean {
  return EXCLUDED_CONTRACTS.has(
    address.toLowerCase()
  );
}
