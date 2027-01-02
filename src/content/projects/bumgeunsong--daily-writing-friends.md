---
repo: "BumgeunSong/daily-writing-friends"
name: "daily-writing-friends"
description: "Writing App"
originalDescription: "Writing App"
descriptionLang: "ko"
readmeQualityOk: true
url: "https://github.com/BumgeunSong/daily-writing-friends"
homepage: "https://dailywritingfriends.com/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [77]
stars: 9
forks: 0
openIssues: 95
closedIssues: 230
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2024-10-19T09:13:28Z"
lastCommitAt: "2027-01-02T10:37:23Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 93
undervaluedScore: 71
maintainers: ["BumgeunSong", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b426e55ed9097f29933fd1788c2475d8836172beefd96cc5d0d0c463553c808/BumgeunSong/daily-writing-friends"
---

# Daily Writing Friends (매일 글쓰기 프렌즈)

Want to write well and deepen your thinking? Nothing beats the habit of writing every day! We'll turn you into someone who writes every day for one month.

## Project Description

'Daily Writing Friends' is a monorepo-based web service that helps users build a habit of writing every day. The current repository includes a user-facing web app (`apps/web`) and an operations admin app (`apps/admin`).

## Tech Stack

- **Monorepo / Package Manager:** pnpm workspace (pnpm 9)
- **Web App:** React 18, Vite 6, TypeScript 5
- **Admin App:** Next.js 16, React 18, TypeScript 5
- **Styling:** Tailwind CSS (web: v3, admin: v4)
- **State Management:** TanStack Query (web: v4, admin: v5)
- **Routing (web):** React Router v6
- **Editor:** Tiptap v3
- **Backend / DB / Auth:** Supabase (Postgres, Auth, RLS)
- **BaaS Integration:** Firebase Storage (legacy images, read-only)
- **Server Functions:** Supabase Edge Functions (Deno)
- **Monitoring:** Sentry
- **Testing:** Vitest, Playwright
