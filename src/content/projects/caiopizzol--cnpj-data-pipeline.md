---
repo: "caiopizzol/cnpj-data-pipeline"
name: "cnpj-data-pipeline"
description: "Pipeline open-source que baixa e processa os dados da Receita Federal para PostgreSQL"
readmeQualityOk: true
url: "https://github.com/caiopizzol/cnpj-data-pipeline"
homepage: "https://cnpj.chat"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["brazil", "cnpj", "etl", "open-data", "pipeline", "postgresql", "python", "receita-federal"]
stars: 354
forks: 88
openIssues: 0
closedIssues: 47
watchers: 6
contributors: 6
recentReleases: 0
createdAt: "2025-06-15T11:11:27Z"
lastCommitAt: "2026-12-22T12:57:16Z"
lastReleaseAt: "2026-03-31T16:38:20Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 94
undervaluedScore: 41
maintainers: ["caiopizzol", "github-actions[bot]", "lucasIsy"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3791b0bf51d6aebec2d3142233513c8326c2b84be0d814fcc753864d3e23b32/caiopizzol/cnpj-data-pipeline"
---

Baixa e processa dados de empresas brasileiras da Receita Federal para PostgreSQL ou Parquet.
  Parte do <a href="https://cnpj.chat">cnpj.chat</a> — dados públicos de empresas, acessíveis para todos.

## Primeira carga

Com [uv](https://docs.astral.sh/uv/), [just](https://github.com/casey/just) e Docker instalados, execute na raiz do repositório

```bash
cp .env.example .env
just up
just run --list
just run
```

Escolha `just run --month 2024-11` para carregar uma competência específica. Agende `just run --ecf` separadamente para os regimes tributários. Para execuções simultâneas, use pastas `TEMP_DIR` distintas.

Para exportar sem banco, use `OUTPUT_FORMAT=parquet just run`. Para exportações simultâneas, use também pastas `PARQUET_OUTPUT_DIR` distintas. Troque a pasta de saída ao mudar de mês ou alternar `PARQUET_TYPED_OUTPUT`.

Para usar a imagem publicada sem clonar o projeto

```bash
docker run --rm ghcr.io/caiopizzol/cnpj-data-pipeline --list
docker run --rm -e OUTPUT_FORMAT=parquet -v "$PWD/parquet:/app/parquet" ghcr.io/caiopizzol/cnpj-data-pipeline
```
