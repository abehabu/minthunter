import {
  type Address,
  type PublicClient
} from "viem";

import {
  getCachedContract,
  saveContract
} from "../database/contracts.js";

const ERC721_INTERFACE_ID = "0x80ac58cd";
const ERC1155_INTERFACE_ID = "0xd9b67a26";

const ERC165_ABI = [
  {
    name: "supportsInterface",
    type: "function",
    stateMutability: "view",
    inputs: [
      {
        name: "interfaceId",
        type: "bytes4"
      }
    ],
    outputs: [
      {
        name: "",
        type: "bool"
      }
    ]
  }
] as const;

const ERC721_OWNER_ABI = [
  {
    name: "ownerOf",
    type: "function",
    stateMutability: "view",
    inputs: [
      {
        name: "tokenId",
        type: "uint256"
      }
    ],
    outputs: [
      {
        name: "",
        type: "address"
      }
    ]
  }
] as const;

export type ContractStandard =
  | "ERC-721"
  | "ERC-1155"
  | "UNKNOWN";

export interface ContractClassification {
  address: Address;
  standard: ContractStandard;
  isContract: boolean;
}

async function detectERC721ByOwnerOf(
  client: PublicClient,
  address: Address,
  tokenId: string | undefined
): Promise<boolean> {
  if (tokenId === undefined) {
    return false;
  }

  try {
    await client.readContract({
      address,
      abi: ERC721_OWNER_ABI,
      functionName: "ownerOf",
      args: [BigInt(tokenId)]
    });

    return true;
  } catch {
    return false;
  }
}

export async function classifyContract(
  client: PublicClient,
  address: Address,
  observedTokenId?: string
): Promise<ContractClassification> {
  const cached =
    getCachedContract(address);

  if (
    cached === "ERC-721" ||
    cached === "ERC-1155"
  ) {
    console.log(
      `[Contract] Cache hit: ${address} → ${cached}`
    );

    return {
      address,
      standard: cached,
      isContract: true
    };
  }

  if (cached === "UNKNOWN") {
    console.log(
      `[Contract] Previous classification was UNKNOWN. Retrying: ${address}`
    );
  }

  console.log(
    `[Contract] Checking: ${address}`
  );

  const code =
    await client.getCode({
      address
    });

  if (!code || code === "0x") {
    return {
      address,
      standard: "UNKNOWN",
      isContract: false
    };
  }

  /*
   * Primary method:
   * ERC-165 interface detection.
   */
  try {
    const isERC721 =
      await client.readContract({
        address,
        abi: ERC165_ABI,
        functionName: "supportsInterface",
        args: [
          ERC721_INTERFACE_ID
        ]
      });

    if (isERC721) {
      saveContract(
        address,
        "ERC-721"
      );

      return {
        address,
        standard: "ERC-721",
        isContract: true
      };
    }
  } catch {
    console.log(
      `[Contract] ERC-165 ERC-721 check failed: ${address}`
    );
  }

  /*
   * Fallback method:
   *
   * The discovery layer found an ERC-721-style
   * Transfer event for this contract.
   *
   * We now test ownerOf() using the observed
   * token ID. A successful ownerOf() call is
   * strong evidence that this is an ERC-721.
   */
  if (
    await detectERC721ByOwnerOf(
      client,
      address,
      observedTokenId
    )
  ) {
    console.log(
      `[Contract] Fallback ownerOf() confirmed ERC-721: ${address}`
    );

    saveContract(
      address,
      "ERC-721"
    );

    return {
      address,
      standard: "ERC-721",
      isContract: true
    };
  }

  /*
   * ERC-1155 detection.
   */
  try {
    const isERC1155 =
      await client.readContract({
        address,
        abi: ERC165_ABI,
        functionName: "supportsInterface",
        args: [
          ERC1155_INTERFACE_ID
        ]
      });

    if (isERC1155) {
      saveContract(
        address,
        "ERC-1155"
      );

      return {
        address,
        standard: "ERC-1155",
        isContract: true
      };
    }
  } catch {
    console.log(
      `[Contract] ERC-165 ERC-1155 check failed: ${address}`
    );
  }

  return {
    address,
    standard: "UNKNOWN",
    isContract: true
  };
}