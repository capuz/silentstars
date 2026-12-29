---
repo: "vuhoanglam/skey"
name: "skey"
description: "SKey — Bộ gõ tiếng Việt mã nguồn mở (macOS & Windows), lõi C11 không cấp phát bộ nhớ, kiểm chứng hình thức bằng CBMC / Lean 4 / Frama-C, 100% offline."
readmeQualityOk: true
url: "https://github.com/vuhoanglam/skey"
language: "C++"
languages: ["C++", "Swift"]
languagePcts: [46, 21]
topics: ["formal-verification", "ime", "input-method", "macos", "telex", "vietnamese", "vni", "windows"]
stars: 10
forks: 0
openIssues: 7
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-12-26T10:23:36Z"
lastCommitAt: "2026-12-29T11:11:20Z"
lastReleaseAt: "2026-12-29T07:22:55Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 35
maintainers: ["vuhoanglam"]
openGraphImageUrl: "https://opengraph.githubassets.com/62eabb9cbf13fbc753610e909cfb9e0a57d4d8922bbd3ca7700f059babbdd9b2/vuhoanglam/skey"
---

# SKey

**Bộ gõ tiếng Việt mã nguồn mở cho macOS và Windows** — lõi C11 không cấp phát bộ nhớ (**64 ns/phím**), **100% offline**, kiểm chứng hình thức tự động trên CI.

[**Tải về từ Releases**](https://github.com/vuhoanglam/skey/releases) · [Cài đặt](#cài-đặt) · [Kiểm chứng hình thức](#kiểm-chứng-hình-thức--quyền-riêng-tư) · [Code Signing Policy](#code-signing-policy) · [Bảo mật](https://github.com/vuhoanglam/skey/blob/HEAD/SECURITY.md)

---

## Điểm nổi bật

- **Siêu nhẹ & không cấp phát heap:** lõi C11 ([`include/skey.h`](https://github.com/vuhoanglam/skey/blob/HEAD/include/skey.h)) chạy hoàn toàn trên stack cố định (`32` ký tự), đạt **64,25 ns/phím** ([số liệu đo](https://github.com/vuhoanglam/skey/blob/HEAD/docs/evidence/v0.5.0/README.md)).
- **Không gạch chân trên macOS:** ứng dụng menu-bar độc lập (`/Applications/SKey.app`), dùng `CGEventTap` + hàng đợi bất đồng bộ với cấu hình tương thích cho Chrome, Safari, Spotlight, VS Code, Terminal, Electron, JetBrains.
- **Hai chế độ trên Windows:** **Universal Hook Mode** (mặc định, siêu nhẹ **~0.6 MB RAM**, **0 mouse wakeups/giây** lúc nghỉ) và **TSF Native IME** (`ITfComposition`, `ITfTextInputProcessorEx`), loại trừ lẫn nhau.
