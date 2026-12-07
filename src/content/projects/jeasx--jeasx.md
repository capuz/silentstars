---
repo: "jeasx/jeasx"
name: "jeasx"
description: "The power of server side rendering with the ease of JSX."
readmeQualityOk: true
url: "https://github.com/jeasx/jeasx"
homepage: "https://www.jeasx.dev"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 138
forks: 2
openIssues: 0
closedIssues: 3
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2023-12-30T22:02:39Z"
lastCommitAt: "2026-12-07T10:33:04Z"
lastReleaseAt: "2026-04-20T07:51:48Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 46
maintainers: ["jablonski"]
openGraphImageUrl: "https://opengraph.githubassets.com/6afa2b2c2b36d090792010bfaa4b34f6c9b0b1d0b64921da188da35ac1489f21/jeasx/jeasx"
discussionCount: 2
---

# Jeasx - the ease of JSX with the power of SSR

Jeasx is a server-side rendering framework for Node.js and Bun. You write pages and
API endpoints as async JSX functions, and Jeasx renders them on the server and
streams the HTML to the browser. Routing comes from your file structure.

It is built on [Fastify](https://fastify.dev),
[jsx-async-runtime](https://github.com/jeasx/jsx-async-runtime) and either
[esbuild](https://esbuild.github.io) or [Bun](https://bun.com) as bundler.

This is the Jeasx core repository. For guides, examples and the project
template, visit <https://www.jeasx.dev>. Live examples are at
<https://expo.jeasx.dev>.

## Development

```sh
npm install
```

The framework is plain JavaScript, so there is no build step. Types are
written by hand: `serverless.d.ts` declares the default export and the fields
Jeasx adds to `FastifyRequest` and `FastifyReply`. Keep it in sync when you
change `serverless.js`.

To try out changes in a full app, use
[jeasx-develop](https://github.com/jeasx/jeasx-develop), an ejected version of
[Jeasx Expo](https://expo.jeasx.dev) that runs the framework code directly
in the project, so it's easy to change and test.
