---
repo: "FeezyHendrix/canary"
name: "canary"
description: "Self Hosted Email Templating Engine"
readmeQualityOk: true
url: "https://github.com/FeezyHendrix/canary"
homepage: "https://feezyhendrix.github.io/canary/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-12-31T07:46:13Z"
lastCommitAt: "2026-12-24T12:35:05Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 34
maintainers: ["FeezyHendrix"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ebc558b5a8cf8f4f6bc12db25eae2e65f1fadaad58972724bf4428952907490/FeezyHendrix/canary"
---

# Canary

Open-source email template designer with a visual drag-and-drop builder. Self-host your email infrastructure with support for multiple email providers.

[Public repository contents and setup](#what-this-repository-contains)

## Features

- **Visual Email Editor** - Drag-and-drop builder with live preview
  - 10 block types: Heading, Text, Button, Image, Divider, Spacer, Container, Columns, Avatar, HTML
  - Nested containers and multi-column layouts
  - Undo/redo, copy/paste, keyboard shortcuts
  - Real-time HTML preview and export

- **PDF Attachments** - Generate PDF versions of your templates
  - Attach PDF to emails automatically
  - Uses the same drag-and-drop designed templates
  - Powered by Gotenberg (included in Docker setup)

- **Background Processing** - Reliable email delivery
  - Async email sending via job queue
  - Automatic retries with exponential backoff
  - Job status tracking

- **Multiple Email Providers** - Connect your preferred service
  - SendGrid
  - Resend
  - Mailgun
  - Amazon SES
  - Postmark
  - Generic SMTP

- **Image Uploads** - S3-compatible storage
  - Drag-and-drop image upload in editor
  - Works with MinIO (local) or AWS S3
