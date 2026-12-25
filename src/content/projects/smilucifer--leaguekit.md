---
repo: "Smilucifer/LeagueKit"
name: "LeagueKit"
description: "LeagueKit — Read-only LoL KIWI / ARAM / Rift Desktop Companion & HUD Overlay (Tauri 2 + Rust + Vue 3)"
readmeQualityOk: true
url: "https://github.com/Smilucifer/LeagueKit"
language: "Rust"
languages: ["Rust", "Vue"]
languagePcts: [72, 21]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-06T10:02:52Z"
lastCommitAt: "2026-12-25T03:53:05Z"
lastReleaseAt: "2026-12-24T19:43:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 53
maintainers: ["Smilucifer"]
openGraphImageUrl: "https://opengraph.githubassets.com/92c8c40101129d0d7c315eca05b6d2e5f81fe6c6d41f1bfe5ca24fd482f53b99/Smilucifer/LeagueKit"
---

# LeagueKit

**LeagueKit v1.6.1** 是一款面向《英雄联盟》国服（海克斯大乱斗 KIWI / 极地大乱斗 ARAM / 召唤师峡谷排位）的本地只读桌面辅助与复盘工具，基于 **Tauri 2 + Rust + Vue 3 + Tailwind CSS** 构建。

> **合规声明**：本工具严格只读，仅通过官方本地 LCU / SGP / Live Client Data (`127.0.0.1:2999`)、Win32 GDI 屏幕区域截图、纯 Rust 本地 PaddleOCR v4 ONNX（`tract-onnx`）与 Windows 原生 `Windows.Media.Ocr` 工作；**绝不读取游戏内存、绝不注入进程、绝不修改客户端文件、绝不安装底层键盘钩子**。

---

## 界面预览

### 1. 主窗口 · 战绩复盘、10 秒复盘错题本与海斗 v3 评分 / 隐藏分
展示近 30 场综合评分、高置信海斗隐藏分预估、趣味与实力标签、单局「10 秒复盘错题本」（重伤/反盾漏出、阵亡占比、符文×出装联动与推塔亮点）以及近 50 场结构弱点图谱；对局结束后由后端静默同步刷新，检测到新版本时顶栏自动显示更新入口。

### 2. 车队化学反应矩阵 · 单排 / 组排表现与搭子定位配合
基于纯本地 SQLite 历史对局自动拆解单排、双排与 3+ 车队胜率差异，提炼「王牌开黑公式」，并量化每位常排搭子的定位搭配胜率矩阵与高频双人英雄组合。

### 3. 海克斯数据 · 个人符文胜率审计（本命神符 / 避坑雷区）
纯本地 SQLite 统计有效海斗对局（自动剔除 300 秒重开局、样本 ≥ 5 场），直观列出你的高胜率「本命神符 Top 5」与低胜率「个人陷阱 Top 5」；英雄强度榜同步支持「全球高分 / 101 国服」口径切换。

### 4. 本局对局 · 5v5 实时阵容与撞车熟人雷达
自动聚合敌我 10 人近 30 场战绩评分、开黑车队识别与本地玩家备注；遇到历史曾同队或交手过的玩家时，自动亮出「熟人 · 同队 / 对手」历史交手战绩角标。

### 5. 选人零遮挡覆盖层 · 阵容缺口体检、私人记忆回流与版本平衡角标
1:1 对齐备战席与预选英雄卡，采用全球高分段胜率口径并内置海斗阵容缺口体检（备战席自动标出「补前排 / 补AD / 补AP」），同时回流本地 SQLite 个人英雄战绩（`我X场XX%` 绝活/慎选）与同队熟人提示；同步国服官方当期版本公告，以 `▲`（增强）/ `▼`（削弱）/ `●`（混合调整）标注变动，100% 点击穿透下悬停即可查看完整数值明细。
