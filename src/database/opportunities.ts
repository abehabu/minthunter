import db from "./db.js";
import type { MintOpportunity } from "../analysis/types.js";

const insertOpportunity = db.prepare(`
  INSERT OR REPLACE INTO opportunities (
    id,
    name,
    contract_address,
    chain,
    mint_price_eth,
    max_supply,
    minted,
    holders,
    sales_24h,
    volume_24h_eth,
    floor_price_eth,
    starts_at,
    ends_at,
    risk,
    score,
    source,
    discovered_at
  )
  VALUES (
    @id,
    @name,
    @contractAddress,
    @chain,
    @mintPriceEth,
    @maxSupply,
    @minted,
    @holders,
    @sales24h,
    @volume24hEth,
    @floorPriceEth,
    @startsAt,
    @endsAt,
    @risk,
    @score,
    @source,
    @discoveredAt
  )
`);

export function saveOpportunity(
  opportunity: MintOpportunity
): void {
  insertOpportunity.run({
    id: opportunity.id,
    name: opportunity.name,
    contractAddress:
      opportunity.contractAddress ?? null,
    chain: opportunity.chain,
    mintPriceEth: opportunity.mintPriceEth,
    maxSupply: opportunity.maxSupply ?? null,
    minted: opportunity.minted ?? null,
    holders: opportunity.holders ?? null,
    sales24h: opportunity.sales24h ?? null,
    volume24hEth:
      opportunity.volume24hEth ?? null,
    floorPriceEth:
      opportunity.floorPriceEth ?? null,
    startsAt:
      opportunity.startsAt?.toISOString() ?? null,
    endsAt:
      opportunity.endsAt?.toISOString() ?? null,
    risk: opportunity.risk,
    score: opportunity.score,
    source: opportunity.source,
    discoveredAt:
      opportunity.discoveredAt.toISOString()
  });
}
