---
repo: "Giveth/analytics-dashboard"
name: "analytics-dashboard"
description: "Analytics dashboard for Giveth data"
readmeQualityOk: true
url: "https://github.com/Giveth/analytics-dashboard"
homepage: "https://stats.giveth.io/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 24
forks: 5
openIssues: 4
closedIssues: 13
watchers: 16
contributors: 21
recentReleases: 0
createdAt: "2022-11-03T16:13:31Z"
lastCommitAt: "2026-12-02T09:28:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 53
maintainers: ["RamRamez", "kkatusic"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6d98e287ff21a67b1ceaf72f95564a3799134c706a705bd8d04f9d8c8ed6c93/Giveth/analytics-dashboard"
---

# Giveth Analytics Dashboard

## 1. Project Overview

### Purpose

The Giveth Analytics Dashboard is a web application that provides data visualization and analytics capabilities for the Giveth ecosystem. It helps track and analyze various metrics and data points related to Giveth's operations and impact.

### Key Features

-   Interactive data visualizations using Highcharts
-   Date-based filtering and analysis
-   Responsive design with styled-components
-   Integration with Giveth's UI design system
-   Real-time data updates
-   Web3 integration using Viem

### Live Links

-   Development: [https://staging.stats.giveth.io/](https://staging.stats.giveth.io/)
-   Production: [https://stats.giveth.io/](https://stats.giveth.io/)

## 2. Architecture Overview

### System Diagram

```mermaid
graph TD
    A[Client Browser] --> B[Next.js Frontend]
    B --> C[API Layer]
    C --> D[Data Sources]
    B --> E[Web3/Viem]
```

### Tech Stack

-   **Frontend Framework**: Next.js 13
-   **UI Library**: React 18
-   **Styling**: Styled Components, Giveth UI Design System
-   **Charts**: Highcharts
-   **Web3**: Viem
-   **Language**: TypeScript
-   **Development Tools**: ESLint, Prettier
