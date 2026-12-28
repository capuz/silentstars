---
repo: "Sagargupta16/LeetCode_Rating_Predictor"
name: "LeetCode_Rating_Predictor"
description: "Full-stack LeetCode contest rating predictor: dense neural network on 7 engineered features (TensorFlow), FastAPI backend + React frontend with live predictions"
readmeQualityOk: true
url: "https://github.com/Sagargupta16/LeetCode_Rating_Predictor"
homepage: "https://leetcode-rating-predictor.onrender.com/"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [65, 27]
topics: ["deep-learning", "fastapi", "graphql", "neural-network", "python", "react", "contest-rating", "leetcode", "machine-learning", "prediction"]
stars: 8
forks: 0
openIssues: 3
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-12-19T13:26:00Z"
lastCommitAt: "2026-12-28T14:41:51Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 82
undervaluedScore: 62
maintainers: ["Sagargupta16", "renovate[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/73163e88b42e0aecdbfdef4e0406085870a01317f7e641520631616b64dbb4f9/Sagargupta16/LeetCode_Rating_Predictor"
fundingLinks: ["GITHUB:https://github.com/Sagargupta16"]
---

# LeetCode Contest Rating Predictor

**[View Live Demo](https://leetcode-rating-predictor.onrender.com/)** -- free-tier instance: a cold start took 31 s on 2026-10-18 (0.3 s once warm). It is kept awake on contest days, see [CI Pipeline](#ci-pipeline).

Predict your LeetCode contest rating change from your rank, with a Dense neural network trained on 242,108 contest records (the dataset holds 295,899 records from 8,182 users; the rest are held out by user). Use the web app (enter a username, hit **Auto-fill** to pull your real ranks) or the [browser extension](#browser-extension), which adds a **Predicted** column to every LeetCode contest ranking page and runs the model in your browser. The model is published on the Hugging Face Hub as [`Sagargupta1610/leetcode-rating-predictor`](https://huggingface.co/Sagargupta1610/leetcode-rating-predictor).

On recent contests of users the model never trained on, it is off by **9.11 and 7.58 rating points** on average in two samples of 50 users, and gets the direction of the change right 90.8% and 90.6% of the time. See [Performance](#performance).
