---
repo: "Filtain/Koma"
name: "Koma"
description: "An open-source professional optical film darkroom & color-grading studio for macOS, natively steerable by AI Agents (MCP / CLI / Python / Skill)"
readmeQualityOk: true
url: "https://github.com/Filtain/Koma"
language: "C++"
languages: ["C++", "Objective-C++"]
languagePcts: [37, 20]
topics: ["ai-agent", "color-grading", "darkroom", "film-emulation", "macos", "mcp", "metal", "photography"]
stars: 11
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-12-23T09:46:56Z"
lastCommitAt: "2026-12-29T11:58:57Z"
lastReleaseAt: "2026-12-26T09:20:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 30
maintainers: ["Filtain"]
openGraphImageUrl: "https://opengraph.githubassets.com/55cb7ca39cfe5b556c0584c6ced38dcdd3842c9f867f076f8666b60a2247b4f0/Filtain/Koma"
---

---

## 简体中文

> **Koma 是一款免费使用、源码公开的专业调色软件。**
> **Koma** 运行在 macOS（Apple Metal）上：它通过**严格模拟物理光学胶片暗房**来重构照片色彩；把日常胶片后期所需的修图、蒙版、装裱与图库功能完整集成在一个原生应用里；并且**原生面向主流 AI Agent 开放标准化调色工具接口**——让 AI 沿着专业调色流程操作真实暗房工具，而不是涂抹重绘像素，从根源杜绝像素破坏与画面幻觉。

**许可变更从 1.3.2 起适用。** 1.3.1 及此前按 Apache 2.0 发布的代码仍适用原许可。[查看使用范围](#使用许可与致谢)

### 为什么做 Koma？—— 物理光学暗房，也是属于 AI 的专业调色台

市面上大多数胶片软件的做法，是在已经裁切过的 sRGB 画面上「盖一层固定 LUT 或调色滤镜」——一旦曝光偏差或光比复杂，高光立刻发死、肤色偏移、暗部断层。

与此同时，越来越多人开始尝试直接让 AI 帮忙仿色修图。但生成式 AI 在直接改图时，往往会造成**像素破坏、纹理失真与图案混乱**，在色彩精准度和动态宽容度上也远难令人满意。AI 修图缺的不是再画一遍像素，而是一套**规范的调色流程**和一款**真正专业、可供操控的调色工具**。

Koma 在 Apple Metal GPU 上完整重走一遍**光线穿过胶片乳剂与暗房光学印相的真实物理过程**，并把这套非破坏专业工具台同时交到你和你的 AI Agent 手中：

```mermaid
flowchart LR
    A["RAW / 数码原片<br/>线性 Rec.2020 光场"]
    B["1. 负片光谱曝光与显影<br/>81 波段（380–780 nm）<br/>染料密度 · 迫冲 · 光晕 · 颗粒"]
    C1["光学放大机 + RA-4 相纸<br/>二向色放大头 · Endura 相纸<br/>光面 / 绒面 / 哑光 · 预闪"]
    C2["专业底片扫描仪<br/>原扫描 / 窄带 / 宽带光源<br/>柔顺胶片高光滚降"]
    D["2. 现代调色与后期<br/>7 类 AI 蒙版 · 修整 · 装裱<br/>Display P3 & 16-bit TIFF"]

    A --> B
    B --> C1
    B --> C2
    C1 --> D
    C2 --> D
```
