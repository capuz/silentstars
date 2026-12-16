---
repo: "redstone-md/volt.rs"
name: "volt.rs"
description: "volt.rs is a React framework with a Rust server."
readmeQualityOk: true
url: "https://github.com/redstone-md/volt.rs"
language: "Rust"
languages: ["Rust", "JavaScript", "TypeScript"]
languagePcts: [51, 27, 22]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-11-26T22:04:55Z"
lastCommitAt: "2026-12-16T16:44:18Z"
lastReleaseAt: "2026-12-14T22:36:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 54
maintainers: ["Rxflex"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1473716018/26ee0463-0194-406b-b7ee-a69371514a30"
---

**volt.rs** is a React framework with a Rust server. You write pages exactly like in the Next.js App Router: `app/` directory, layouts, `Link`, `useRouter`, the metadata API, Tailwind CSS and shadcn/ui, or with the Pages Router (`pages/`, `getServerSideProps`, `next/router`). The server, the loaders and the server actions are Rust. React is rendered on the server inside an embedded JavaScript engine, so production needs a single native binary and no Node.js.

```bash
npm create volt-rs@latest my-app
cd my-app && npm run dev
```

Starter templates: `default` (todos with Rust actions), `web` (no Rust), `blog` (prerendered posts, Open Graph images, RSS), `auth` (sign-in, sessions, guards, middleware), `dashboard` (admin shell, chart, filtered tables), `fullstack` (email and OAuth accounts, admin area, on SQLite, PostgreSQL, MySQL or MongoDB with optional Redis) and `saas` (teams, invitations, Stripe billing, landing with pricing), all with Tailwind CSS and shadcn/ui; the last two use React Bits components. Pick one with `npm create volt-rs@latest my-app -- --template auth`; see [Getting started](https://github.com/redstone-md/volt.rs/blob/main/docs/getting-started.md#create-an-app).
