---
repo: "DigarSingh/Netflix-Movie-Recommendation-System"
name: "Netflix-Movie-Recommendation-System"
description: "A content-based movie recommendation system that suggests similar movies based on your preferences, built with Python and Streamlit."
readmeQualityOk: true
url: "https://github.com/DigarSingh/Netflix-Movie-Recommendation-System"
homepage: "https://netflix-movie-recommendation-systemm.streamlit.app/"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [100]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-07-04T15:42:26Z"
lastCommitAt: "2026-12-08T18:03:47Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 35
maintainers: ["DigarSingh"]
openGraphImageUrl: "https://opengraph.githubassets.com/12a0df893cf387ccab229f4130e9d1404a30513ca3da2850a4c969f9b3597cbb/DigarSingh/Netflix-Movie-Recommendation-System"
---

# Netflix Movie Recommendation System

A content- and quality-aware movie recommendation system built on the TMDB 5000 dataset using Python, scikit-learn, and Streamlit.

## Overview

This application recommends movies by combining weighted metadata similarity (genres, directors, top cast, and keywords), cleaned/stemmed narrative TF-IDF similarity (title, tagline, overview), and an adjustable IMDb-style weighted quality blend.

## Features

- **Centered Natural Search & Disambiguation:** Real text search input over all **4,803 unique TMDB titles** with typo tolerance (e.g., `incepton` -> `Inception`) and inline disambiguation chips for colliding titles (e.g., `Batman (1989)` vs `Batman (1966)`).
- **Interactive Discovery:** One-click quick picks, **Surprise me** random recommendation, **Discover Movies** browse view (`Popular`, `Top Rated`, `Newest`), and **"More like this"** pivoting on every card.
- **Explainable Recommendations:** Every pick shows relative fit %, TMDB/IMDb ratings, and why it matched (shared director, cast, genres, or themes).
