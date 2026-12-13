import axios from "axios";
import "dotenv/config";

const env = (globalThis as typeof globalThis & {
  process?: {
    env?: Record<string, string | undefined>;
  };
}).process?.env ?? {};

const token = env.TELEGRAM_BOT_TOKEN;

if (!token) {
  throw new Error(
    "TELEGRAM_BOT_TOKEN is missing from .env"
  );
}

const telegramUrl =
  `https://api.telegram.org/bot${token}`;

export async function sendTelegramMessage(
  chatId: string,
  message: string
): Promise<void> {
  await axios.post(
    `${telegramUrl}/sendMessage`,
    {
      chat_id: chatId,
      text: message
    }
  );
}