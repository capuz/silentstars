---
repo: "wJubran/QuantumTerminal"
name: "QuantumTerminal"
description: "Free & open-source trading terminal: volatility cones, bands & options levels on live charts — MetaTrader 5 & Rithmic feeds, built-in simulated market, English & Arabic guide."
readmeQualityOk: true
url: "https://github.com/wJubran/QuantumTerminal"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [63, 36]
topics: ["algorithmic-trading", "day-trading", "electron", "fastapi", "metatrader5", "python", "rithmic", "trading", "tradovate", "volatility"]
stars: 38
forks: 15
openIssues: 7
closedIssues: 0
watchers: 3
contributors: 2
recentReleases: 3
createdAt: "2026-05-20T22:49:46Z"
lastCommitAt: "2027-01-02T10:42:40Z"
lastReleaseAt: "2026-10-18T00:02:01Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 68
undervaluedScore: 41
maintainers: ["claude", "wJubran"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1245093167/ca0d7ac7-59fe-406b-b6f1-48db678c63d7"
discussionCount: 1
---

# Quantum Terminal

**A free, open-source trading terminal that draws probability models —<br/>volatility cones, bands and options levels — on top of live charts.**

**English** · [العربية](https://github.com/wJubran/QuantumTerminal/blob/HEAD/README.ar.md)

> **بالعربية:** ‏Quantum Terminal منصة تداول مجانية ومفتوحة المصدر، ترسم فوق الشارت الحي المدى الذي يُرجَّح
> إحصائياً أن يتحرك فيه السعر، وتعمل على Windows وmacOS وLinux مع سوق محاكى مدمج لا يحتاج أي وسيط.
> **[اقرأ الشرح الكامل بالعربية، مع المتطلبات وطريقة التشغيل خطوة بخطوة ↓](#الشرح-بالعربية)**

---

## Why Quantum Terminal?

Most retail platforms are built around lagging indicators such as RSI or MACD. Quantum Terminal
shows the **range price is statistically expected to travel** instead: forecast cones from GBM,
Merton jump-diffusion (MJD) and Bates models, volatility bands and options-market levels (gamma
exposure, call/put walls, max pain), drawn right on the live candles.

It is a fast, local **display terminal**: heavy calculations run in the background, so the app
itself stays light — live charts, order entry and position management, all on your own computer.
