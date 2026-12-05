---
repo: "KhaledAshrafH/FTP-Client-Server-Application"
name: "FTP-Client-Server-Application"
description: "This is a implementation of a FTP (File Transfer Protocol) client-server application using Java sockets. The client can connect to the server, login with username and password, and download files from the server. The server can handle multiple clients and authenticate them using a file that stores the authorized users and their passwords. The serve"
readmeQualityOk: true
url: "https://github.com/KhaledAshrafH/FTP-Client-Server-Application"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["file-transfer-protocol", "ftp", "ftp-client", "ftp-server", "java", "java-socket-programming", "java-sockets", "socket-programming"]
stars: 12
forks: 5
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2022-02-10T13:31:17Z"
lastCommitAt: "2026-12-05T19:40:22Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 37
maintainers: ["KhaledAshrafH"]
openGraphImageUrl: "https://opengraph.githubassets.com/51d9c6efb4531e3b0113754010c2d98dec97d8be6aeb80eba9841e4c3fdc4dca/KhaledAshrafH/FTP-Client-Server-Application"
---

# FTP Client–Server

**Java socket file-transfer app modelled on FTP: a multithreaded server with a control channel and a data channel, user authentication and file download by category.**

---

## 📖 About

A simplified **FTP-style** file server and client written with raw **Java sockets** for the *Computer Networks* course. Like real FTP, it separates the **control connection** (commands and replies) from the **data connection** (file bytes):

| Channel | Port | Used for |
|---|:-:|---|
| Control | **33222** | Login, directory choice, file request, replies |
| Data | **33223** | Opened per download to stream the file, then closed |
