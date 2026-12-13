import db from "./db.js";

export type ContractStandard =
  | "ERC-721"
  | "ERC-1155"
  | "UNKNOWN";

db.exec(`
  CREATE TABLE IF NOT EXISTS contracts (
    address TEXT PRIMARY KEY,
    standard TEXT NOT NULL,
    checked_at TEXT NOT NULL
  );
`);

const getContractStatement = db.prepare(`
  SELECT address, standard
  FROM contracts
  WHERE address = ?
`);

const saveContractStatement = db.prepare(`
  INSERT OR REPLACE INTO contracts (
    address,
    standard,
    checked_at
  )
  VALUES (?, ?, ?)
`);

export function getCachedContract(
  address: string
): ContractStandard | null {
  const result =
    getContractStatement.get(
      address.toLowerCase()
    ) as
      | {
          address: string;
          standard: ContractStandard;
        }
      | undefined;

  return result?.standard ?? null;
}

export function saveContract(
  address: string,
  standard: ContractStandard
): void {
  saveContractStatement.run(
    address.toLowerCase(),
    standard,
    new Date().toISOString()
  );
}
