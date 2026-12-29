---
repo: "PabloAlaniz/MercadoLibre-Scraper"
name: "MercadoLibre-Scraper"
description: "Script en python para la extraccion de datos sobre Mercado Libre usando BeautifulSoup4 y Pandas"
readmeQualityOk: true
url: "https://github.com/PabloAlaniz/MercadoLibre-Scraper"
language: "Python"
languages: ["Python", "Go"]
languagePcts: [73, 27]
stars: 11
forks: 17
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2023-10-12T22:07:49Z"
lastCommitAt: "2026-12-29T14:34:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 90
undervaluedScore: 67
maintainers: ["PabloAlaniz"]
openGraphImageUrl: "https://opengraph.githubassets.com/c213a55c8a9e370a2d7ff7c48b8998558257f938d23963974302ae575d7d19e9/PabloAlaniz/MercadoLibre-Scraper"
---

# MercadoLibre Scraper 🛒

Scraper de MercadoLibre Argentina: inmuebles, productos y vehículos. Se usa como librería de Python, por línea de comandos o desde un dashboard web. El núcleo de inmuebles también está como módulo Go.

## ✨ Características

- **Tres búsquedas**: inmuebles, productos y vehículos, con resultados y fichas tipados.
- **Lectura por capas con respaldo**: cada página se lee de más de una manera (datos embebidos, JSON-LD, HTML); si una falla, responde la siguiente.
- **Núcleos sin red**: armar URLs y leer páginas no baja nada; se puede usar con cualquier cliente HTTP.
- **Ritmo de pedidos configurable**: espera entre pedidos como lo haría una persona y, si el sitio bloquea, espera más y reintenta.
- **Tres interfaces**: `ml-inmuebles`, `ml-productos` y `ml-dashboard`.
- **Exportación a CSV** y precios en pesos y en dólares (DolarAPI).
- **Capas con reglas verificadas por un test** (ver [Capas](#-capas)).

## 📋 Requisitos

- Python 3.11 o superior
- Dependencias (se instalan con el paquete, ver `pyproject.toml`):
  - `requests`, `beautifulsoup4` y `pandas`
  - Para el dashboard (extra `dashboard`): `Flask`
