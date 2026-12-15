---
repo: "AleksandrHovhannisyan/eleventy-plugin-robotstxt"
name: "eleventy-plugin-robotstxt"
description: "Generate a robots.txt file for your Eleventy site"
readmeQualityOk: true
url: "https://github.com/AleksandrHovhannisyan/eleventy-plugin-robotstxt"
homepage: "https://www.npmjs.com/package/eleventy-plugin-robotstxt"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["11ty", "eleventy", "eleventy-plugin", "robots-txt"]
stars: 10
forks: 0
openIssues: 1
closedIssues: 1
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2024-04-17T23:25:37Z"
lastCommitAt: "2026-12-15T23:43:16Z"
lastReleaseAt: "2024-04-20T16:49:43Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 35
maintainers: ["AleksandrHovhannisyan"]
openGraphImageUrl: "https://opengraph.githubassets.com/e64dfa1e6fff2e096e29828d706ec302247ece4cb497dc60a06f9a6380c2d475/AleksandrHovhannisyan/eleventy-plugin-robotstxt"
---

# eleventy-plugin-robotstxt

> **Note**
>
> This plugin is only compatible with Eleventy versions `>= 3.0.0-alpha.6`.

Automatically generate a [robots.txt file](https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt) for your Eleventy site using front matter.

## Getting Started

Install the plugin in your project using your preferred package manager:

```
npm install --save-dev eleventy-plugin-robotstxt
```

And update your Eleventy config to import and use the plugin:

```js
import EleventyPluginRobotsTxt from "eleventy-plugin-robotstxt";

export default (eleventyConfig) => {
  /** @type {import("eleventy-plugin-robotstxt/typedefs.js").EleventyPluginRobotsTxtOptions} */
  const eleventyPluginRobotsTxtOptions = {};
  eleventyConfig.addPlugin(
    EleventyPluginRobotsTxt,
    eleventyPluginRobotsTxtOptions,
  );
};
```

See [the examples](#examples) for how you might configure the plugin for different use cases.

## API

The following plugin options are available for use in your `.eleventy.js` configuration:
