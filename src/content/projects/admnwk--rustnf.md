---
repo: "Admnwk/rustnf"
name: "rustnf"
description: "Emissor aberto de NFS-e nacional e NF-e (modelo 55) em Rust: montagem, assinatura A1, Sefin Nacional e SEFAZ, DANFSe e DANFE em PDF, documentos recebidos, IBS/CBS; CLI, API HTTP, MCP e interface de desktop para Windows."
readmeQualityOk: true
url: "https://github.com/Admnwk/rustnf"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["brasil", "cbs", "cli", "danfse", "ibs", "mcp", "nfs-e", "nfse", "nota-fiscal", "reforma-tributaria"]
stars: 11
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-21T00:11:36Z"
lastCommitAt: "2026-12-16T01:07:12Z"
lastReleaseAt: "2026-11-29T23:43:04Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 52
maintainers: ["Admnwk"]
openGraphImageUrl: "https://opengraph.githubassets.com/3482af0e64534311d196c3128640d387a6373aadeb78585a8fc2b878e1b70520/Admnwk/rustnf"
---

# rustnf

Emissor aberto de notas fiscais eletrônicas, escrito em Rust: **NFS-e** do padrão nacional (Sefin Nacional / ADN),
**NF-e** (modelo 55) e **NFC-e** (modelo 65), com as SEFAZ. Tem um programa para Windows (`rustnf-gui`), um
binário (`rustnf`) com **linha de comando**, **API HTTP** e **servidor MCP** no mesmo executável e um **app Android**
que emite a NFS-e pelo celular; por baixo, uma biblioteca.

## Baixar e emitir

Para emitir notas pelo programa para Windows, sem escrever código:

1. Baixe o `.zip` para Windows da [versão mais recente](https://github.com/Admnwk/rustnf/releases/latest),
   descompacte e abra o `rustnf-gui.exe`. Não há instalador.
2. Tenha à mão o certificado A1 da empresa (o arquivo `.pfx`) e a senha dele.
3. Siga o **[Primeiro uso](https://github.com/Admnwk/rustnf/blob/HEAD/docs/PRIMEIRO_USO.md)**: configurar, emitir em teste (sem valor fiscal) e só depois passar
   para produção.

No celular (Android 8 ou mais novo), o `.apk` da mesma página instala o app **Nota no Bolso**, que emite a NFS-e: veja [App Android](https://github.com/Admnwk/rustnf/blob/HEAD/docs/ANDROID.md).
