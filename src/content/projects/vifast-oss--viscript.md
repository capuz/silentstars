---
repo: "vifast-oss/ViScript"
name: "ViScript"
description: "Ngôn ngữ lập trình dễ học cho người Việt: cú pháp gọn như Python, kiểm tra kiểu như Rust, lỗi báo tiếng Việt. Không con trỏ, không unsafe, không kế thừa. Học sinh cấp 3 đọc 10 phút là viết được chương trình đầu tiên."
readmeQualityOk: true
url: "https://github.com/vifast-oss/ViScript"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["compiler", "education", "high-school", "interpreter", "learning", "programming-language", "rust", "vietnamese", "vifast", "viscript"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 3
createdAt: "2026-11-17T12:49:03Z"
lastCommitAt: "2026-12-09T17:13:35Z"
lastReleaseAt: "2026-12-09T14:20:58Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 55
maintainers: ["vifastoss"]
openGraphImageUrl: "https://opengraph.githubassets.com/4155d4246f6d9692955b80567f8c8d864d2b21df75c32d5c419dc5fd2f5d4e62/vifast-oss/ViScript"
---

# ViScript

**Ngôn ngữ lập trình hiện đại, an toàn và dễ dùng ngay — cú pháp gọn như Python, kiểm kiểu tĩnh như Rust, hỗ trợ đặt tên và chẩn đoán lỗi bằng tiếng Việt.**

Phiên bản hiện hành: **[`v0.2.0`](https://github.com/vifast-oss/ViScript/releases/tag/v0.2.0)** · Không con trỏ, không `unsafe`, không kế thừa lớp · Chạy một lệnh `vis run`.

---

## 1. Cài đặt

Cách nhanh nhất là cài bộ quản lý phiên bản **`visup`** — tự tải bản phát hành chính thức, xác thực SHA-256 bắt buộc và cài lệnh `vis` (không cần cài Rust hay tự biên dịch).

### Linux (`x86_64`)

```sh
curl -fsSL https://github.com/vifast-oss/ViScript/releases/download/v0.2.0/install.sh | sh -s -- --version 0.2.0
export PATH="$HOME/.visup/bin:$PATH"
visup update stable --dist-server https://github.com/vifast-oss/ViScript/releases/download/v0.2.0
visup default stable
```

*(Mở lại terminal mới hoặc giữ dòng `export PATH="$HOME/.visup/bin:$PATH"` trong `~/.bashrc` / `~/.zshrc`.)*
