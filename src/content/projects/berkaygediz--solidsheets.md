---
repo: "berkaygediz/SolidSheets"
name: "SolidSheets"
description: "A modern spreadsheet editor with ML integration, supporting real-time graphs and formulas."
readmeQualityOk: true
url: "https://github.com/berkaygediz/SolidSheets"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["cell", "column", "lightweight", "python", "row", "table", "functions", "qt", "table-processor", "formula"]
stars: 16
forks: 1
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2023-10-18T21:21:23Z"
lastCommitAt: "2026-12-22T08:54:41Z"
lastReleaseAt: "2025-03-17T02:54:26Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 36
maintainers: ["berkaygediz"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/706914039/d96feff6-6410-4beb-b9ee-82c819221246"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/berkaygediz"]
discussionCount: 0
---

# SolidSheets

-0F766E)

SolidSheets is a desktop and mobile (Android) spreadsheet editor and CLI/MCP tool for CSV, SSFS, SSFS64, XLSX, and XLS files. It runs on Python 3.14, PySide6 6.12, NumPy, and pyqtgraph 0.14.

## What it includes

- Virtualised grid (`QTableView` over sparse cell storage) built to stay responsive on sheets with 50,000+ rows.
- Multi-sheet tabs (`add`, `rename`, `duplicate`, `reorder`, `delete`) with cross-sheet formulas like `=SUM(Sheet1!A1:A10)`.
- AST formula evaluator supporting `SUM`, `AVERAGE`, `COUNT`, `COUNTA`, `MIN`, `MAX`, `MEDIAN`, `STDEV`, `PRODUCT`, `ABS`, `SQRT`, `ROUND`, `FLOOR`, `CEIL`, `MOD`, `POW`, `IF`, `IFERROR`, `AND`, `OR`, `NOT`, `LEN`, `UPPER`, `LOWER`, `TRIM`, `LEFT`, `RIGHT`, `CONCAT`, `VLOOKUP`, and `PI`, plus an `fx` popup with live result previews.
- 200-step undo/redo across edits, pastes, formatting, sorting, and sheet changes.
- 30 built-in workbook templates for budgets, invoices, payroll, cash flow, inventory, loans, timesheets, trackers, gradebooks, and more, each with formatted cells, live formulas, and a thumbnail preview in the Start screen.
