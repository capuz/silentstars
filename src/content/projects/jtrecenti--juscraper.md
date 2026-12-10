---
repo: "jtrecenti/juscraper"
name: "juscraper"
description: "Raspador (sempre incompleto) de tribunais do sistema judiciário."
readmeQualityOk: true
url: "https://github.com/jtrecenti/juscraper"
homepage: "https://jtrecenti.github.io/juscraper/"
language: "HTML"
languages: ["HTML"]
languagePcts: [84]
topics: ["jurimetria", "scraper", "cdad"]
stars: 78
forks: 25
openIssues: 30
closedIssues: 218
watchers: 4
contributors: 8
recentReleases: 1
createdAt: "2025-01-16T11:34:21Z"
lastCommitAt: "2026-12-10T18:47:47Z"
lastReleaseAt: "2026-09-15T21:20:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 55
maintainers: ["bdcdo"]
openGraphImageUrl: "https://opengraph.githubassets.com/939896f511dda2391598603a98b42fe549afca43788c4cb56c8ce6922611850c/jtrecenti/juscraper"
---

# juscraper

Raspador de tribunais e outros sistemas relacionados ao poder judiciário brasileiro. Coleta jurisprudência, processos e documentos de tribunais superiores, estaduais e federais e de agregadores nacionais, e devolve os dados em tabelas do pandas.

## Instalação

### Com uv (recomendado)

O [uv](https://docs.astral.sh/uv/) instala o juscraper e as dependências em poucos segundos, bem mais rápido que o `pip`.

```bash
uv add juscraper           # em um projeto gerenciado pelo uv
uv pip install juscraper   # em um ambiente virtual já existente
```

### Com pip

```bash
pip install juscraper
```

### Versão de desenvolvimento

Para instalar a versão mais recente do repositório:

```bash
pip install git+https://github.com/jtrecenti/juscraper.git
```

Alguns tribunais precisam de dependências opcionais, e o JusBR e o PDPJ, de login no gov.br. O que instalar em cada caso está em [Setup and access](https://jtrecenti.github.io/juscraper/setup.html), na documentação.
