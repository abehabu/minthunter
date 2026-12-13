import { defineChain } from "viem";
import "dotenv/config";

const alchemyApiKey = process.env.ALCHEMY_API_KEY;

if (!alchemyApiKey) {
  throw new Error(
    "ALCHEMY_API_KEY is missing from .env"
  );
}

export const robinhoodChain = defineChain({
  id: 4663,

  name: "Robinhood Chain",

  nativeCurrency: {
    name: "Ether",
    symbol: "ETH",
    decimals: 18
  },

  rpcUrls: {
    default: {
      http: [
        `https://robinhood-mainnet.g.alchemy.com/v2/${alchemyApiKey}`
      ]
    }
  },

  blockExplorers: {
    default: {
      name: "Robinhood Blockscout",
      url: "https://robinhoodchain.blockscout.com"
    }
  }
});