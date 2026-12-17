---
repo: "marziyemonshizadeh/Rtl-Cms"
name: "Rtl-Cms"
description: "This is a cms project. i used React js / Typescript / Redux-Toolkit"
readmeQualityOk: true
url: "https://github.com/marziyemonshizadeh/Rtl-Cms"
homepage: "https://rtl-cms.vercel.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [88]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-10-20T20:44:14Z"
lastCommitAt: "2026-12-17T11:28:03Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 69
undervaluedScore: 57
maintainers: ["marziyemonshizadeh"]
openGraphImageUrl: "https://opengraph.githubassets.com/68dc6e1c5c75fea506a0355b8bc39fbfb476a6462298cc094cfdc0d8b1fea577/marziyemonshizadeh/Rtl-Cms"
---

# Rtl-Cms
This is a react js + typescript project bootstrapped with vite.
Please turn on your vpn first, then click on the link below
> Live demo [https://rtl-cms.vercel.app/](https://rtl-cms.vercel.app/)
## Technologies Used

  

## Docker development

Start the frontend and mock API with:

```sh
npm run docker:dev
```

The frontend is available at http://localhost:5173 and the API at http://localhost:3000.
Docker installs dependencies from `package-lock.json` using `npm ci`. The startup
command renews the anonymous `/app/node_modules` volume so dependencies from an
older container cannot hide packages installed in the rebuilt image. This fixes
errors such as `Cannot find module 'tailwindcss-animate'` after adding dependencies.

Stop the services with `npm run docker:dev:down`.

## Theme customization

Edit `src/index.css` for theme changes. Color variables accept complete CSS
colors: names such as `red`, hex values such as `#ef4444`, and functions such as
`rgb(239 68 68)` or `hsl(0 84% 60%)`. Bare HSL channels such as `0 84% 60%`
must be wrapped in `hsl(...)`.
