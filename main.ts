// The Worst Pizza Topping — make.fun bounty entry.
// Writes one funny line (under 200 chars) pitching a terrible pizza
// topping to /output/entry.txt. Deterministic: same bytes every run.
// Note: we never delete /output itself — only write inside it, so the
// grader (running as an unprivileged user) can always write here.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Our newest topping: wet gym socks, lightly toasted. Crunchy, soggy, still damp — a pizza so bad it apologizes before you even take a bite.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
