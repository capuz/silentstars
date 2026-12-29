---
repo: "ardennguyen/zalo-mcp"
name: "zalo-mcp"
description: "Zalo MCP Server for zalo-agent-cli"
readmeQualityOk: true
url: "https://github.com/ardennguyen/zalo-mcp"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [69]
stars: 17
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-06-30T08:11:40Z"
lastCommitAt: "2026-12-29T23:03:14Z"
lastReleaseAt: "2026-11-29T01:35:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 49
maintainers: ["ardennguyen"]
openGraphImageUrl: "https://opengraph.githubassets.com/e942497112a9506bd9ef94b4d35f269519f392223482f1fa1e20230b261ddf45/ardennguyen/zalo-mcp"
---

# zalo-mcp

Gói cài đặt độc lập **Model Context Protocol (MCP)** server và CLI wrapper cho Zalo. Cho phép cài đặt toàn cục qua `npm` hoặc triển khai trong môi trường đóng gói (sandbox) 1-click giúp AI agents (Claude Code, Cursor) tự động hóa Zalo Personal & Official Account mà không làm rác máy tính của bạn. Cả hai cách cài đặt đều cung cấp lệnh `zalo-mcp` trực tiếp trên terminal.

**[Tiếng Việt](#bắt-đầu-nhanh)** | **[English](#english)**

> **Tip**
>
> **Sự khác biệt giữa `zalo-mcp` và `zalo-agent-cli`?**
> - **`zalo-agent-cli`**: Là bộ mã nguồn lõi (engine). Xử lý toàn bộ logic API, login, và chứa mã nguồn thật sự của MCP Server.
> - **`zalo-mcp` (Repo này)**: Là vỏ bọc triển khai nhanh (deployment & CLI wrapper). Nó không chứa mã nguồn lõi mà chuyển tiếp toàn bộ lệnh CLI và khởi chạy MCP Server từ `@ardennguyen/zalo-agent-cli`. Dù bạn cài toàn cục (`npm i -g @ardennguyen/zalo-mcp`) hay dùng script 1-click tạo thư mục biệt lập (tự động `npm link` và cấu hình `.env`), bạn đều có thể chạy lệnh `zalo-mcp` ở bất kỳ đâu.

---
