---
repo: "DanielMichalski/personal-portfolio-website"
name: "personal-portfolio-website"
description: "Responsive portfolio website template with Bootstrap 4,  Particles.js animations and scroll effects. Automated  deployment via Docker Compose and GitHub Actions."
readmeQualityOk: true
url: "https://github.com/DanielMichalski/personal-portfolio-website"
homepage: "https://www.danielmichalski.com"
language: "HTML"
languages: ["HTML", "JavaScript", "CSS"]
languagePcts: [32, 29, 20]
topics: ["bootstrap", "bootstrap4", "jquery", "owl-carousel", "magnific-popup", "isotope", "ripple-effect", "parallax", "particles-js", "particles"]
stars: 24
forks: 22
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2020-10-07T20:40:13Z"
lastCommitAt: "2026-12-01T11:55:48Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 65
undervaluedScore: 42
maintainers: ["DanielMichalski"]
openGraphImageUrl: "https://opengraph.githubassets.com/540f97fdfb2bc2466a26395d6e5bdb731177494d3a3ecee64c8f0312a80a27e8/DanielMichalski/personal-portfolio-website"
---

# Personal website

Source of [www.danielmichalski.com](https://www.danielmichalski.com/): a static page built with Bootstrap 4, jQuery
and a few animation libraries, with a small PHP endpoint for the contact form. There is no build step.

## Structure

| Path | Content |
|------|---------|
| `www/index.html` | The whole page |
| `www/scss/`, `www/css/style.css` | Theme sources and the compiled stylesheet |
| `www/css/fixes.css` | Cookie consent and form additions |
| `www/js/` | Libraries and their setup; `consent/` and `contact/` are the site's own scripts |
| `www/php/` | Contact form (reCAPTCHA v3 and `mail()`) |
| `www/.htaccess` | Redirects, security headers, caching |
| `tests/` | Contact form tests |

Bump `?v=` in `index.html` after changing a script or a stylesheet that has it.

## Running locally

Requires [Docker](https://www.docker.com/products/docker-desktop).

```bash
cp www/php/config.example.php www/php/config.php
```

Put a reCAPTCHA v3 secret into `config.php`. The key pair must allow the `localhost` domain, and its site key
goes into `data-recaptcha-key` in `index.html`.

```bash
docker compose up -d --build
```
