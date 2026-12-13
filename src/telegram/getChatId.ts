import axios from "axios";
import "dotenv/config";

declare const process: {
  env: Record<string, string | undefined>;
};

const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
  throw new Error(
    "TELEGRAM_BOT_TOKEN is missing"
  );
}

async function main() {
  const response = await axios.get(
    `https://api.telegram.org/bot${token}/getUpdates`
  );

  console.log(
    JSON.stringify(response.data, null, 2)
  );
}

main().catch(console.error);