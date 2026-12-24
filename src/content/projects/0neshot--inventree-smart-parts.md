---
repo: "0neShot/inventree-smart-parts"
name: "inventree-smart-parts"
description: "An industrial-grade InvenTree plugin featuring a zero-click DataMatrix barcode scanner, automated API part creation, and 'PureScan' – a 100% mouse-free warehouse terminal"
readmeQualityOk: true
url: "https://github.com/0neShot/inventree-smart-parts"
language: "Python"
languages: ["Python"]
languagePcts: [67]
topics: ["barcode-scanner", "digikey-api", "inventory-management", "inventree", "inventree-plugin", "mouser-api", "inventreeplugins", "element14", "tme-api", "bom-mapping"]
stars: 10
forks: 3
openIssues: 7
closedIssues: 59
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-14T20:26:58Z"
lastCommitAt: "2026-12-24T10:48:29Z"
lastReleaseAt: "2026-09-09T15:14:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 58
maintainers: ["claude", "0neShot"]
openGraphImageUrl: "https://opengraph.githubassets.com/2cb360919d7ee6d79a066c59c4870c9b83c8d290bcf2373daff87d002e8c36ca/0neShot/inventree-smart-parts"
---

# ⚡ SmartParts — Intelligent InvenTree Plugin

SmartParts fills [InvenTree](https://inventree.org/) with electronic components. Give it an MPN, a BOM or the label on a bag, and it creates the part with category, parameters, datasheet, image and supplier parts from **Mouser, DigiKey, LCSC, element14 / Farnell and TME**.

---

## 📌 What it does

| Task | Where in InvenTree |
| :--- | :--- |
| **Create a part** from all distributors at once | **Import from Supplier** in the list of parts |
| **Complete parts** that you import from a file | in the background, if the setting "Complete New Parts" is on |
| **Import a BOM** from Altium or another program and create the missing parts | tab **Import BOM** of an assembly |
| **Find parts that cannot be ordered yet** and add their supplier parts | tab **Order Check** of an assembly |
| **Order from the manufacturer itself**, for example a sponsor | tab **Direct Supplier** of a manufacturer |
| **Scan labels** of distributors with a hardware scanner | no click into a field needed, see below |
| **Book stock only with a scanner** | the PureScan terminal |
| **Let a language model do it** | through MCP, see below |
