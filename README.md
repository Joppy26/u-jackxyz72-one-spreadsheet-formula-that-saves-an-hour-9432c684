# One Spreadsheet Formula That Saves an Hour

[![u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684 rank](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/Joppy26/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684 reward](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/Joppy26/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)

Entry for the make.fun bounty [One Spreadsheet Formula That Saves an Hour](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684): one Google Sheets formula that cleans a messy email list in a single spilling cell, with a worked example, a when-to-use line, and an error checklist.

```
Clean a messy email list in one cell (Google Sheets)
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
- Spaces survive: non-breaking spaces from web pastes are not trimmed; replace them first.
```

## Run

```sh
node main.ts
```

Writes the entry to `$OUTPUT_DIR/entry.txt` if `OUTPUT_DIR` is set, otherwise `/output/entry.txt`, and prints it. Node 22, no dependencies.
