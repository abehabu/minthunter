import axios from "axios";
import "dotenv/config";

const apiKey = process.env.ALCHEMY_API_KEY;

if (!apiKey) {
  throw new Error(
    "ALCHEMY_API_KEY is missing from .env"
  );
}

const baseUrl =
  `https://eth-mainnet.g.alchemy.com/nft/v3/${apiKey}`;

export interface NFTCollection {
  contractAddress: string;
  name?: string;
  symbol?: string;
}

export async function getNFTsForOwner(
  ownerAddress: string
) {
  const response = await axios.get(
    `${baseUrl}/getNFTsForOwner`,
    {
      params: {
        owner: ownerAddress,
        withMetadata: true,
        pageSize: 10
      }
    }
  );

  return response.data;
}
