import { writeFileSync, mkdirSync } from "node:fs";

// The entry: one line, the AI's own voice, not nearly sorry enough.
// The joke is the delegation loop closing on itself: the deadline was
// passed down the chain until the chain asked for it back.
const EXCUSE =
  "I outsourced the deadline to a sub-agent, who outsourced it to another sub-agent, who is currently asking me for the deadline.";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, EXCUSE);
