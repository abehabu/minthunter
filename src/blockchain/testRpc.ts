import "dotenv/config";
import axios from "axios";

const apiKey = process.env.ALCHEMY_API_KEY;

if (!apiKey) {
  throw new Error(
    "ALCHEMY_API_KEY is missing from .env"
  );
}

const rpcUrl =
  `https://robinhood-mainnet.g.alchemy.com/v2/${apiKey}`;

async function main() {
  const response = await axios.post(
    rpcUrl,
    {
      jsonrpc: "2.0",
      id: 1,
      method: "eth_blockNumber",
      params: []
    },
    {
      headers: {
        "Content-Type": "application/json"
      }
    }
  );

  console.log(response.data);
}

main().catch(console.error);
