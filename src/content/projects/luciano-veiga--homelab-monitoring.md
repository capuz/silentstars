---
repo: "luciano-veiga/homelab-monitoring"
name: "homelab-monitoring"
description: "Laboratório de observabilidade estilo NOC/ISP: Prometheus, Grafana, Zabbix e monitoramento de rede (MikroTik via SNMP), com critérios de estabilidade, evidências reais e runbooks de troubleshooting documentados."
readmeQualityOk: true
url: "https://github.com/luciano-veiga/homelab-monitoring"
homepage: "https://lucianoveiga.is-a.dev/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["alertmanager", "grafana", "homelab", "isp", "mikrotik", "monitoring", "network-monitoring", "noc", "observability", "prometheus"]
stars: 23
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-23T00:43:33Z"
lastCommitAt: "2026-12-26T23:45:20Z"
lastReleaseAt: "2026-09-16T00:18:29Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 78
undervaluedScore: 14
maintainers: ["luciano-veiga"]
openGraphImageUrl: "https://opengraph.githubassets.com/b83828ade4bebd942c2af4af302603bd8264a8c8b3d651bb4438e1652f79daf9/luciano-veiga/homelab-monitoring"
---

🇧🇷 Português | [🇺🇸 English](https://github.com/luciano-veiga/homelab-monitoring/blob/HEAD/README.en.md)

# homelab-monitoring

Laboratório de observabilidade estilo NOC/ISP, rodando via Docker Compose, simulando a operação de monitoramento de uma infraestrutura real: host, rede (MikroTik via SNMP) e um segundo pilar de monitoramento (Zabbix) ao lado do Prometheus/Grafana.

Cada etapa do laboratório é documentada com critérios de estabilidade, evidências de execução e runbooks de troubleshooting real — veja `docs/` e `etapas/`.

## Stack

- **Prometheus**: coleta e armazena métricas (host + rede)
- **Grafana**: visualização em dashboards
- **Node Exporter**: expõe métricas do host (CPU, memória, disco) para o Prometheus coletar
- **snmp_exporter**: traduz métricas SNMP de equipamentos de rede (MikroTik) para o Prometheus coletar
- **MikroTik hEX S**: roteador físico monitorado via SNMP (interfaces, tráfego, disponibilidade)
- **Zabbix** (server + web + PostgreSQL): segundo pilar de monitoramento, com descoberta automática (LLD) de itens via SNMP

## Como rodar

    docker compose up -d
