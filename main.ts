import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Works because one LET-bound normalized array feeds FILTER, UNIQUE, and SORT, so cleaning, deduping, and ordering happen in a single spill with no helper columns.
const entry = `Clean a messy email list in one cell (Google Sheets)
Paste in B2:
=LET(x,ARRAYFORMULA(LOWER(TRIM(A2:A1000))),SORT(UNIQUE(FILTER(x,x<>""))))
Trims spaces, lowercases, drops blanks, dedupes and sorts A-Z, spilling down. No helper columns or dragging.

Example A2:A7 -> B2:B4:
"  Ana@Example.com " -> ana@example.com
bob@example.com -> bob@example.com
ANA@example.com -> cara@example.com
(blank)
"  cara@example.com"
"bob@example.com "

When: before a mail merge or CRM import, replacing an hour of find-and-replace, Remove Duplicates and sorting hundreds of signups by hand.

Checklist:
- #REF!: cells below B2 are occupied; clear the spill area.
- #N/A: range is all blank/wrong. Start at A2 (header out); extend past row 1000 for longer lists or rows are silently missed.
- Still duplicated: punctuation differs (ana@x.com.) or text numbers ("01" vs "1") count as different to UNIQUE.
- Spaces survive: non-breaking spaces from web pastes are not trimmed; replace them first.`;

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
