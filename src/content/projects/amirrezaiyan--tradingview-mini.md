---
repo: "AmirRezaiyan/Tradingview_mini"
name: "Tradingview_mini"
description: "A lightweight TradingView-style charting app built with React. It supports interactive candlestick charts, drawing tools, and technical indicators like RSI and MACD. Designed for flexibility, performance, and easy integration into trading platforms."
readmeQualityOk: true
url: "https://github.com/AmirRezaiyan/Tradingview_mini"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [77]
stars: 36
forks: 14
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-11-08T16:13:51Z"
lastCommitAt: "2026-12-29T11:58:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 43
maintainers: ["AmirRezaiyan", "dhyabi2", "webbrain-one"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f3cb27ec584aecad943caa2072083c73f29e8b84e985d82682c84bbf788518c/AmirRezaiyan/Tradingview_mini"
---

# TradingView Mini

A lightweight, full-stack charting workspace built with **React**, **Django REST Framework**, and **Lightweight Charts**. It provides interactive candlestick charts for crypto and forex markets, technical indicators, drawing tools, a watchlist, and symbol-based notes.

## Features

- Crypto market data from Binance.
- Forex candles and quotes through Twelve Data (requires an API key).
- Candlestick charts with 1m, 5m, 15m, 30m, 1h, 4h, 1d, 1w, and 1M intervals.
- RSI, MACD, SMA, and EMA indicators.
- Trend lines, horizontal lines, rectangles, Fibonacci retracements, and freehand drawings.
- Browser-local favorites and drawing persistence.
- Notes attached to the selected symbol. Notes are shared by everyone using the same backend instance; they are not private per-user notes.

## Tech stack

- **Frontend:** React 19, Vite, Axios, Lightweight Charts.
- **Backend:** Python, Django 5.2, Django REST Framework.
- **Database:** SQLite by default.

## Requirements

- Python 3.10 or newer.
- Node.js 20.19+ or 22.12+.
- npm.

## Run locally

Open two terminals from the repository root.

### 1. Start the backend

**Windows PowerShell**
