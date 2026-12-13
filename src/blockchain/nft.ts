import {
  type Address,
  type PublicClient
} from "viem";

const NFT_METADATA_ABI = [
  {
    name: "name",
    type: "function",
    stateMutability: "view",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "string"
      }
    ]
  },
  {
    name: "symbol",
    type: "function",
    stateMutability: "view",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "string"
      }
    ]
  },
  {
    name: "totalSupply",
    type: "function",
    stateMutability: "view",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "uint256"
      }
    ]
  }
] as const;

export interface NFTContractInfo {
  address: Address;
  name: string | null;
  symbol: string | null;
  totalSupply: string | null;
}

async function readString(
  client: PublicClient,
  address: Address,
  functionName: "name" | "symbol"
): Promise<string | null> {
  try {
    const result =
      await client.readContract({
        address,
        abi: NFT_METADATA_ABI,
        functionName
      });

    return result;
  } catch {
    return null;
  }
}

async function readTotalSupply(
  client: PublicClient,
  address: Address
): Promise<string | null> {
  try {
    const result =
      await client.readContract({
        address,
        abi: NFT_METADATA_ABI,
        functionName: "totalSupply"
      });

    return result.toString();
  } catch {
    return null;
  }
}

export async function inspectNFTContract(
  client: PublicClient,
  address: Address
): Promise<NFTContractInfo> {
  const [name, symbol, totalSupply] =
    await Promise.all([
      readString(
        client,
        address,
        "name"
      ),

      readString(
        client,
        address,
        "symbol"
      ),

      readTotalSupply(
        client,
        address
      )
    ]);

  return {
    address,
    name,
    symbol,
    totalSupply
  };
}
