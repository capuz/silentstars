---
repo: "datdtpl-maker/Antigravity-Auto-Hub"
name: "Antigravity-Auto-Hub"
description: "Ứng dụng Windows (WPF/PowerShell) quản lý đa tài khoản, theo dõi quota từng model và tự động xoay tài khoản Antigravity Desktop."
readmeQualityOk: true
url: "https://github.com/datdtpl-maker/Antigravity-Auto-Hub"
language: "PowerShell"
languages: ["PowerShell", "JavaScript"]
languagePcts: [74, 21]
topics: ["antigravity", "automation", "powershell", "windows", "wpf"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-09-01T02:58:56Z"
lastCommitAt: "2026-12-01T21:45:00Z"
lastReleaseAt: "2026-11-26T06:45:18Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 78
undervaluedScore: 42
maintainers: ["datdtpl-maker"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d53f5d862bf713c550446e301751726a9d76447a19ca1eacaba29c3697bae97/datdtpl-maker/Antigravity-Auto-Hub"
---

# Antigravity Auto-Hub

**Quản lý đa tài khoản, theo dõi quota theo từng model và tự động xoay tài khoản Antigravity Desktop trên Windows.**

---

## Tính năng chính

- **Dashboard trực quan (WPF, không cần cài thêm thư viện):** Hiển thị toàn bộ pool tài khoản với gói (**Free / Pro / Ultra**), tìm kiếm, bộ lọc trạng thái, sắp xếp theo cột và nhật ký xoay.
- **Theo dõi đầy đủ từng dòng model hiện hành:**
  - **Hạn mức chung:** `Gemini 5 giờ`, `Gemini Tuần`
  - **Nhóm Gemini:** `Gemini 3 Flash`, `Gemini 4 Neon`, `Gemini 4 Carbon`, `Gemini 4 Hydrogen`
  - **Nhóm Claude:** `Claude Opus 5.5`, `Claude Sonnet 5.5`
- **Phân biệt rõ trạng thái quota:**
  - **Phần trăm (`0%` – `100%`):** Quota thực tế do Google trả về (`0%` là hết quota thật).
  - **Vòng nét đứt (`—`):** Model chưa được cấp quyền / bị tắt (`disabled: true`, ví dụ *Carbon Unavailable*) hoặc chưa có dữ liệu. Rê chuột vào vòng tròn hoặc bấm **ⓘ** để xem chi tiết từng biến thể và thời điểm reset.
- **Xoay tài khoản tự động & an toàn:**
  - Đọc trực tiếp model đang chọn trong Antigravity IDE, gồm `Gemini 4 Neon` và `Orchestrator (Neon/Argon/Carbon)`. Mức `Extra` của Neon và Hydrogen khớp với `XHigh` trong API.
