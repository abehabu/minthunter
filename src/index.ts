import dns from "node:dns";
import "dotenv/config";
import { runScanner } from "./discovery/scanner.js";

dns.setDefaultResultOrder("ipv4first");

const SCAN_INTERVAL_MS = 30_000;

async function main() {
  console.log("================================");
  console.log("       MINT HUNTER v0.2");
  console.log("================================");

  console.log(
    `Scanner interval: ${SCAN_INTERVAL_MS / 1000}s`
  );

  await runScanner();

  setInterval(async () => {
    try {
      await runScanner();
    } catch (error) {
      console.error(
        "[Scanner Error]",
        error
      );
    }
  }, SCAN_INTERVAL_MS);
}

main().catch((error) => {
  console.error(
    "MintHunter failed:",
    error
  );

  process.exit(1);
});