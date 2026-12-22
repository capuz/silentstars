---
repo: "mailtrap/mailtrap-nodejs"
name: "mailtrap-nodejs"
description: "Official mailtrap.io Node.js client"
readmeQualityOk: true
url: "https://github.com/mailtrap/mailtrap-nodejs"
homepage: "https://mailtrap.io"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["email", "javascript", "mail", "mailtrap-io", "nodejs", "typescript"]
stars: 121
forks: 21
openIssues: 0
closedIssues: 33
watchers: 13
contributors: 20
recentReleases: 0
createdAt: "2022-06-13T16:00:30Z"
lastCommitAt: "2026-12-22T20:24:32Z"
lastReleaseAt: "2026-03-17T14:29:57Z"
status: "thriving"
tags: []
healthScore: 99
undervaluedScore: 48
maintainers: ["Rabsztok", "dependabot[bot]", "izikaj"]
openGraphImageUrl: "https://opengraph.githubassets.com/17141701e1146d3c2174a3e6a627a6cad2744084356a7ef473de5d7e5bfadd49/mailtrap/mailtrap-nodejs"
---

# Mailtrap Node.js client - Official

## Prerequisites

To get the most out of this official Mailtrap.io Node.js SDK:

- [Create a Mailtrap account](https://mailtrap.io/signup)

- [Verify your domain](https://mailtrap.io/sending/domains)

- Use Node.js 22 or newer

## Installation

You can install the package via [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/):

```bash
npm install mailtrap

# or, if you are using Yarn:
yarn add mailtrap
```

## Usage

You should use ES modules or CommonJS imports in your application to load the package.

### Minimal usage (Transactional sending)

The quickest way to send a single transactional email with only the required parameters:

```ts
import { MailtrapClient } from "mailtrap";

const mailtrap = new MailtrapClient({
  token: process.env.MAILTRAP_API_KEY, // You can create your API key here https://mailtrap.io/api-tokens
});

mailtrap
  .send({
    from: { name: "Mailtrap Test", email: "sender@example.com" },
    to: [{ email: "recipient@example.com" }],
    subject: "Hello from Mailtrap Node.js",
    text: "Plain text body",
  })
  .then(console.log)
  .catch(console.error);
```
