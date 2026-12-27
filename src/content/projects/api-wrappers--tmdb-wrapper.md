---
repo: "Api-Wrappers/tmdb-wrapper"
name: "tmdb-wrapper"
description: "Typed client for the whole TMDB v3 API: movies, TV shows, people, search, images, and watch providers, with rate limits and retries handled."
readmeQualityOk: true
url: "https://github.com/Api-Wrappers/tmdb-wrapper"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [87]
topics: ["tmdb", "tmdb-api", "typescript", "javascript", "nodejs", "api-client", "api-wrapper", "bun", "movie-api", "movie-database"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 10
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-02-24T15:55:15Z"
lastCommitAt: "2026-12-27T18:19:24Z"
lastReleaseAt: "2026-03-01T05:09:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 54
maintainers: ["TDanks2000", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7d80cef6c31701143909aae4c4e36b949148d20953eec5ff60c997f2a0235f8a/Api-Wrappers/tmdb-wrapper"
---

A typed TypeScript client for the whole TMDB v3 API.

Get movies, TV shows, people, images, and watch providers from [The Movie Database](https://www.themoviedb.org).

- Covers every v3 endpoint, and is checked against TMDB's schema every week.
- Types are tested against real responses.
- Loads related data in one request, and the result's type matches.
- Stays within TMDB's rate limit, and retries failed reads.

> Upgrading from 3.x? See [Migrating to 4.0](https://github.com/Api-Wrappers/tmdb-wrapper/blob/HEAD/docs/migrating-to-v4.md).

## Install

```bash
npm install @api-wrappers/tmdb-wrapper
```

Works with Node.js 22 or newer, and Bun. For browsers, see [Authentication](https://github.com/Api-Wrappers/tmdb-wrapper/blob/HEAD/docs/authentication.md#in-a-browser).

## Quick start

Copy your **API Read Access Token** from [TMDB's API settings](https://www.themoviedb.org/settings/api).

```ts
import { imageUrl, TMDB } from "@api-wrappers/tmdb-wrapper";

const tmdb = new TMDB(process.env.TMDB_ACCESS_TOKEN!);

const { results } = await tmdb.movies.popular();

for (const movie of results) {
  console.log(movie.title, movie.release_date, imageUrl(movie.poster_path, "w342"));
}
```
