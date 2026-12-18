---
repo: "valentinschabschneider/elliot"
name: "elliot"
description: "Elliot is a web service that converts HTML to PDFs with https://pagedjs.org"
readmeQualityOk: true
url: "https://github.com/valentinschabschneider/elliot"
homepage: "https://elliot-demo.pages.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["chromium", "pagedjs", "pdf", "openapi", "nestjs"]
stars: 9
forks: 1
openIssues: 7
closedIssues: 39
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-03-23T10:52:50Z"
lastCommitAt: "2026-12-18T22:18:13Z"
lastReleaseAt: "2023-10-21T00:09:47Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 97
undervaluedScore: 65
maintainers: ["valentinschabschneider"]
openGraphImageUrl: "https://opengraph.githubassets.com/39633a537c14613ed1e971b2353033a49e6f8f2987d8ec5bda3d61e928b9bfe3/valentinschabschneider/elliot"
fundingLinks: ["GITHUB:https://github.com/valentinschabschneider", "CUSTOM:https://www.paypal.me/ValiSchabi"]
---

# Elliot

Elliot is a web service that converts HTML to PDFs with [Paged.js](https://pagedjs.org).

## Demo

Check out the [repo (valentinschabschneider/elliot-demo)](https://github.com/valentinschabschneider/elliot-demo) or the hosted version at https://elliot-demo.pages.dev.

## OpenAPI documentation

View the OpenAPI documentation of the hosted demo at https://elliot.up.railway.app/api or locally via http://localhost:3000/api with your browser.

## Making requests

There are some things you should know before making requests to Elliot.
First of all there are two different ways to generate PDF's. Synchronous (`now`) and asynchronous (`soon`).
In the background they are basically doing the same thing, but the print `now` endpoints wait for the print job to finish and then returns the result.
The print `soon` endpoint returns a job id with whicht you can check the job status and collect the result later.

### Input types

`http` and `https` URL's and raw HTML are supported. To print a local file, send its content as raw HTML.

### Hooks

You can delay the printing or run something after the pagination with `before` and `after`.
