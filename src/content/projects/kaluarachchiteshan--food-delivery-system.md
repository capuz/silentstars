---
repo: "kaluarachchiteshan/food-delivery-system"
name: "food-delivery-system"
description: "A full-stack, scalable Food Delivery System designed to connect customers, restaurants, and delivery drivers in real-time. This platform allows users to browse menus, place orders, track deliveries live, and manage restaurant inventories seamlessly."
readmeQualityOk: true
url: "https://github.com/kaluarachchiteshan/food-delivery-system"
language: "JavaScript"
languages: ["JavaScript", "CSS"]
languagePcts: [63, 21]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-21T06:24:22Z"
lastCommitAt: "2026-12-30T11:08:25Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 88
undervaluedScore: 42
maintainers: ["kaluarachchiteshan", "oshadimindula123"]
openGraphImageUrl: "https://opengraph.githubassets.com/e7606bc506d50e7a8fcabc26e4ba732301421f0ef59fb5e004a523d0d3575295/kaluarachchiteshan/food-delivery-system"
---

# Crave Club: Food Delivery System

A food ordering web app with a React frontend, a Node/Express API and MongoDB, packaged with Docker. Customers pick a kitchen or search the whole menu, save addresses, place orders, follow them live, cancel or repeat them, and rate their food after delivery. Restaurant staff work from a live order board, change prices, mark dishes as sold out and read sales figures. Prices are in Sri Lankan rupees (LKR); no payment is collected.

## Run with Docker

```bash
cp .env.example .env    # then set JWT_SECRET and MONGO_URI
docker compose up -d --build
```

Open http://localhost:8081. To stop it, run `docker compose down`. Data is stored in MongoDB Atlas.

### Local database instead of Atlas

To work without Atlas (offline, or on a network that blocks it), set this in `.env`:

```
MONGO_URI=mongodb://database:27017/food-delivery
```

and start with the `local-db` profile, which adds a MongoDB container with its data in the `mongo_data` volume:

```bash
docker compose --profile local-db up -d --build
```
