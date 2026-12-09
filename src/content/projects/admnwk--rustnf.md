---
repo: "Admnwk/rustnf"
name: "rustnf"
description: "Emissor aberto de NFS-e nacional e NF-e (modelo 55) em Rust: montagem, assinatura A1, Sefin Nacional e SEFAZ, DANFSe e DANFE em PDF, documentos recebidos, IBS/CBS; CLI, API HTTP, MCP e interface de desktop para Windows."
readmeQualityOk: true
url: "https://github.com/Admnwk/rustnf"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["brasil", "cbs", "cli", "danfse", "ibs", "mcp", "nfs-e", "nfse", "nota-fiscal", "reforma-tributaria"]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-21T00:11:36Z"
lastCommitAt: "2026-12-09T16:44:44Z"
lastReleaseAt: "2026-11-29T23:43:04Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 56
maintainers: ["Admnwk"]
openGraphImageUrl: "https://opengraph.githubassets.com/abbe52e2681aedf5e6601fe044f93850acc167d5d1a7e9b01064989f57278a72/Admnwk/rustnf"
---

# rustnf

Emissor aberto de notas fiscais eletrônicas, escrito em Rust: **NFS-e** do padrão nacional (Sefin Nacional / ADN),
**NF-e** (modelo 55) e **NFC-e** (modelo 65), com as SEFAZ. Tem uma janela para Windows (`rustnf-gui`) e um binário
(`rustnf`) com **linha de comando**, **API HTTP** e **servidor MCP** no mesmo executável; por baixo, uma biblioteca.

## Baixar e emitir

Para emitir notas pela janela, sem programar nada:

1. Baixe o `.zip` para Windows da [versão mais recente](https://github.com/Admnwk/rustnf/releases/latest),
   descompacte e abra o `rustnf-gui.exe`. Não há instalador.
2. Tenha à mão o certificado A1 da empresa (o arquivo `.pfx`) e a senha dele.
3. Siga o **[Primeiro uso](https://github.com/Admnwk/rustnf/blob/HEAD/docs/PRIMEIRO_USO.md)**: configurar, emitir em teste (sem valor fiscal) e só depois passar
   para produção.

O resto deste arquivo é a referência completa: cada comando, a configuração, a API e o que foi conferido.
