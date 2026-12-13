import { blockchainClient } from "../blockchain/client.js";
import { sendTelegramMessage } from "../telegram/bot.js";
import { saveOpportunity } from "../database/opportunities.js";
import { createTestOpportunity } from "./testOpportunity.js";

export async function runScanner(): Promise<void> {
  const blockNumber =
    await blockchainClient.getBlockNumber();

  console.log(
    `[Scanner] Block: ${blockNumber}`
  );

  const opportunity =
    createTestOpportunity();

  saveOpportunity(opportunity);

  const message =
    `🔎 MintHunter Scan\n\n` +
    `🖼 ${opportunity.name}\n` +
    `⛓ ${opportunity.chain}\n` +
    `💎 Mint: FREE\n` +
    `📦 Supply: ${opportunity.maxSupply}\n` +
    `👥 Holders: ${opportunity.holders}\n` +
    `📈 24h Sales: ${opportunity.sales24h}\n` +
    `💰 Floor: ${opportunity.floorPriceEth} ETH\n\n` +
    `🧠 Score: ${opportunity.score}/100\n` +
    `⚠️ Risk: ${opportunity.risk}`;

  const chatId =
    process.env.TELEGRAM_CHAT_ID;

  if (!chatId) {
    throw new Error(
      "TELEGRAM_CHAT_ID is missing"
    );
  }

  await sendTelegramMessage(
    chatId,
    message
  );

  console.log("[Scanner] Telegram alert sent.");
}