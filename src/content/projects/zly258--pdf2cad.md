---
repo: "zly258/PDF2CAD"
name: "PDF2CAD"
description: "Recover editable DXF drawings when the original DWG is unavailable: vector PDF conversion with native dimensions, engineering text and symbol blocks, plus batch processing. Not for scans."
originalDescription: "Recover editable DXF drawings when the original DWG is unavailable: vector PDF conversion with native dimensions, engineering text and symbol blocks, plus batch processing. Not for scans. | 原 DWG 丢失？将矢量 PDF 工程图恢复为可编辑 DXF，重建尺寸标注、文字和符号块，支持批量转换；不支持扫描图。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zly258/PDF2CAD"
homepage: "https://github.com/zly258/PDF2CAD"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["cad", "converter", "dxf", "engineering-drawing", "pdf", "pdf-to-dxf", "python", "vector", "autocad", "pyside6"]
stars: 12
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-10-25T05:56:05Z"
lastCommitAt: "2026-12-28T13:51:14Z"
lastReleaseAt: "2026-12-25T04:30:59Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 77
undervaluedScore: 57
maintainers: ["zly258", "zhangly1403"]
openGraphImageUrl: "https://opengraph.githubassets.com/3a5e4d42f7ea67b11c30dc917c184c4fab2fc4b354e391fc4b19ffdb53e01ad8/zly258/PDF2CAD"
fundingLinks: ["CUSTOM:https://ifdian.net/a/zhangly1403", "CUSTOM:https://ifdian.net/order/create?user_id=3db8e630e6dc11f1b37452540025c377"]
---

Use PDF2CAD to recover editable CAD elements when the original DWG file is lost and you only have a printed or exported **vector PDF**. It supports batch conversion, engineering text and geometry recognition, and a Chinese/English desktop interface.

**Scanned PDFs and JPG/PNG images are not supported.** Check dimensions, text, and symbols in the conversion output before using it for engineering work.

## Real equipment drawing conversion: plastic tensile testing machine

The equipment drawings are from the [ASTM D638 plastic tensile testing machine](https://github.com/diegura386/tensile-testing-machine-astm-d638) open-sourced by Diego Víctor Saavedra Ravier, licensed under CERN-OHL-S-2.0. The original PDFs were used directly, converted with unmodified PDF2CAD v1.1.7, and read back independently with ezdxf.

**Moving crosshead assembly (MET-PMC-200)**: includes an exploded view, orthographic views, section views, part numbers, text, and a material bill of materials. Actual output: 10 native dimensions and 239 editable text entities.
