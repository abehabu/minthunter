# MintHunter

**A TypeScript-based blockchain monitoring and NFT opportunity research project.**

MintHunter is an experimental application built to explore NFT activity monitoring, blockchain event analysis, opportunity scoring, SQLite storage and Telegram notifications.

The project is actively under development.

## Current Technology Stack

- TypeScript
- Node.js
- Viem
- Alchemy RPC
- SQLite with better-sqlite3
- Telegram Bot API
- Zod
- Pino

## Current Project Structure

```text
minthunter/
├── src/
│   ├── analysis/
│   ├── blockchain/
│   ├── config/
│   ├── database/
│   ├── discovery/
│   │   └── adapters/
│   ├── opportunities/
│   ├── scoring/
│   ├── telegram/
│   └── index.ts
├── tests/
├── .env.example
├── .gitignore
├── package.json
└── tsconfig.json
```

## Current Features and Development

- Blockchain RPC connection through Viem and Alchemy.
- ERC-721 Transfer event parsing.
- NFT mint-event identification using the zero address.
- Block-range chunking for RPC queries.
- NFT discovery and opportunity-scoring modules.
- SQLite opportunity storage.
- Telegram notification integration.
- Periodic scanner execution.

**Development note:** The current scanner still uses a test opportunity generator. Full integration of live NFT discovery into the production scanning pipeline is ongoing. The project should therefore be considered an experimental prototype, not a production-ready NFT alert service.

## Requirements

- Node.js
- npm
- An Alchemy API key for the configured Robinhood Chain endpoint.
- A Telegram bot and chat ID for notifications.

## Installation

Clone the repository:

```bash
git clone https://github.com/abehabu/minthunter.git
cd minthunter
```

Install dependencies:

```bash
npm install
```

Create your environment file:

```bash
cp .env.example .env
```

Add your own credentials to `.env`:

```env
ALCHEMY_API_KEY=your_alchemy_api_key
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
TELEGRAM_CHAT_ID=your_telegram_chat_id
```

Never publish your real `.env` file or API credentials.

## Available Commands

```bash
npm run dev
```

Runs the application in development mode.

```bash
npm run check
```

Checks TypeScript types.

```bash
npm run build
```

Compiles the TypeScript project.

```bash
npm start
```

Runs the compiled application.

## Testing

The repository currently contains development and integration test scripts within the source directories. A formal automated test suite and standard test command are still to be established.

## Roadmap

- [ ] Complete live NFT discovery integration.
- [ ] Connect real discovery results to the scanning pipeline.
- [ ] Improve opportunity scoring and filtering.
- [ ] Add automated tests.
- [ ] Improve error handling and logging.
- [ ] Add usage examples and sample output.
- [ ] Improve deployment and configuration documentation.

## Author

**Abednego Gambo Habu**

Computer Science graduate interested in cybersecurity, blockchain engineering, AI and software development.

GitHub: [@abehabu](https://github.com/abehabu)

---

This project is developed for learning, experimentation and portfolio demonstration.
