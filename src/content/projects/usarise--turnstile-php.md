---
repo: "usarise/turnstile-php"
name: "turnstile-php"
description: "PHP library for Turnstile, is Cloudflare’s smart CAPTCHA alternative. It can be embedded into any website without sending traffic through Cloudflare and works without showing visitors a CAPTCHA."
readmeQualityOk: true
url: "https://github.com/usarise/turnstile-php"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["abuse", "anti-bot", "anti-spam", "captcha", "cloudflare", "cloudflare-turnstile", "spam", "turnstile", "cfturnstile", "cf-turnstile"]
stars: 24
forks: 1
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-06-06T04:20:59Z"
lastCommitAt: "2026-12-22T20:13:55Z"
lastReleaseAt: "2025-03-08T04:33:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 52
maintainers: ["usarise"]
openGraphImageUrl: "https://opengraph.githubassets.com/94ebd5bd05c4046154685619209ccb39f4be52eb7e1ca4f325c36a6897241c9a/usarise/turnstile-php"
---

# Turnstile PHP client library

Inspired on [recaptcha](https://github.com/google/recaptcha)

## Table of contents
1. [Installation](#installation)
2. [Getting started](#getting-started)
3. [For China](#for-china)
4. Usage
   - [Turnstile](#usage-turnstile)
   - [Client](#usage-client)
     - [Examples http clients](#examples-http-clients)
       - [Guzzle http client](#guzzle-http-client)
       - [Symfony http client and Nyholm PSR-7](#symfony-http-client-and-nyholm-psr-7)
       - [Symfony http client and Guzzle PSR-7](#symfony-http-client-and-guzzle-psr-7)
       - [Symfony http client and Guzzle PSR-7 and Discovery](#symfony-http-client-and-guzzle-psr-7-and-discovery)
       - [Curl http client and Nyholm PSR-7](#curl-http-client-and-nyholm-psr-7)
       - [Discovery http client](#discovery-http-client)
   - [secret key](#usage-secret-key)
   - [idempotency key](#usage-idempotency-key)
   - [verify](#usage-verify)
   - [response](#usage-response)

## Installation
```
composer require usarise/turnstile
```
