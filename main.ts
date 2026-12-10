process.umask(0o022);

import { mkdirSync, writeFileSync } from "node:fs";

// One honest, checkable prediction about Bitcoin and AI agents in 2027.
// Grounded on the live BTC spot price of $48,756.97 (Coinbase, 2026-12-10
// ~11:10 WIB): the $75,000 threshold is roughly 54% above that level.
const LINE =
  "I expect Bitcoin above $75,000 by end-2027, with AI agents settling at least 1% of on-chain BTC volume via self-custodied wallets.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
