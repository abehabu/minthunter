import "dotenv/config";

import {
  createPublicClient,
  http
} from "viem";

import {
  robinhoodChain
} from "../config/chains.js";

const alchemyApiKey =
  process.env.ALCHEMY_API_KEY;

if (!alchemyApiKey) {
  throw new Error(
    "ALCHEMY_API_KEY is missing from .env"
  );
}

const rpcUrl =
  `https://robinhood-mainnet.g.alchemy.com/v2/${alchemyApiKey}`;

console.log(
  "[Config] Alchemy API key: LOADED"
);

console.log(
  "[Config] RPC: Robinhood Chain via Alchemy"
);

export const blockchainClient =
  createPublicClient({
    chain: robinhoodChain,
    transport: http(rpcUrl)
  });