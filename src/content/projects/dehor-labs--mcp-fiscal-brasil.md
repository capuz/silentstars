---
repo: "DeHor-Labs/mcp-fiscal-brasil"
name: "mcp-fiscal-brasil"
description: "Servidor MCP fiscal brasileiro: CNPJ, NF-e, NFS-e, CT-e, SPED, eSocial, Simples Nacional, Reforma 2026. 44 tools, zero-cadastro, tabelas offline. Python."
readmeQualityOk: true
url: "https://github.com/DeHor-Labs/mcp-fiscal-brasil"
homepage: "https://fiscal.dehor.dev"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["ai", "brasil", "claude", "cnpj", "fiscal", "llm", "mcp", "mcp-server", "nfe", "python"]
stars: 476
forks: 100
openIssues: 15
closedIssues: 4
watchers: 14
contributors: 2
recentReleases: 0
createdAt: "2026-03-27T17:32:34Z"
lastCommitAt: "2026-12-28T12:15:26Z"
lastReleaseAt: "2026-06-21T18:27:28Z"
status: "thriving"
tags: ["under_pressure"]
healthScore: 80
undervaluedScore: 27
maintainers: ["dependabot[bot]", "nikolasdehor", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a514ef425f263d7f42ebe9dfab600fca4f1f4e2a2269291237458a9c6eebfc57/DeHor-Labs/mcp-fiscal-brasil"
discussionCount: 5
---

---

## Início rápido

Vai integrar um ERP, uma plataforma de pagamentos ou um agente? Veja o [guia de integração para a Reforma Tributária em 2027](https://github.com/DeHor-Labs/mcp-fiscal-brasil/blob/HEAD/docs/getting-started/integracao-rtc-2027.md). O guia inclui o cronograma técnico do Imposto Seletivo na NF-e e na NFC-e e o leiaute preliminar da NFS-e Digi.

```bash
uvx mcp-fiscal-brasil
```

> **Para manter sempre atualizado:** `uvx` cacheia a versão instalada. Use `uvx mcp-fiscal-brasil@latest` ou `uvx --refresh mcp-fiscal-brasil` para forçar a versão mais recente do [PyPI](https://pypi.org/project/mcp-fiscal-brasil/).

### Claude Desktop

Edite `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) ou `%APPDATA%\Claude\claude_desktop_config.json` (Windows):

```json
{
  "mcpServers": {
    "fiscal-brasil": {
      "command": "uvx",
      "args": ["mcp-fiscal-brasil"]
    }
  }
}
```

Reinicie o Claude Desktop. As ferramentas fiscais aparecem automaticamente, sem nenhuma chave de API.

---
