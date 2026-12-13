import Database from "better-sqlite3";

const db = new Database("minthunter.db");

db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS opportunities (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    contract_address TEXT,
    chain TEXT NOT NULL,
    mint_price_eth REAL NOT NULL,
    max_supply INTEGER,
    minted INTEGER,
    holders INTEGER,
    sales_24h INTEGER,
    volume_24h_eth REAL,
    floor_price_eth REAL,
    starts_at TEXT,
    ends_at TEXT,
    risk TEXT NOT NULL,
    score INTEGER NOT NULL,
    source TEXT NOT NULL,
    discovered_at TEXT NOT NULL
  );
`);

export default db;
