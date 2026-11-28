---
repo: "njh/gen-webid-cert"
name: "gen-webid-cert"
description: "Shell script to generate a Self-signed Certificate for use with WebID"
readmeQualityOk: true
url: "https://github.com/njh/gen-webid-cert"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["webid", "foaf", "foaf-ssl"]
stars: 15
forks: 5
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2018-01-15T10:49:51Z"
lastCommitAt: "2026-11-28T12:07:08Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 90
undervaluedScore: 34
maintainers: ["njh"]
openGraphImageUrl: "https://opengraph.githubassets.com/5149415b372c48f8ce9c9631a8a0023cb818e7a4370dadd057834e751f66b79c/njh/gen-webid-cert"
---

gen-webid-cert.sh
=================

`gen-webid-cert.sh` is a shell script to create a self-signed certificate for
use with [WebID](http://webid.info/). A WebID can be used to login to a website
using a client certificate, along with a FOAF document providing information
about you.

It works by creating a self-signed client certificate, where the Subject
Alternative Name (SAN) in the certificate points to the URI of yourself in a 
[FOAF](http://xmlns.com/foaf/spec/) document. The FOAF document the references
the Public Key of your certificate, allowing you to prove that you are the
person described in the FOAF document.

The script requires:
- A bourne compatible shell, such as [Bash](https://en.wikipedia.org/wiki/Bash_(Unix_shell))
- The `openssl` command line tool

When you run the shell script it asks you for:
- Your Name
- Your WebID (a URI that can be de-referenced in a FOAF document) 

It then outputs:
- `webid.pem` - a PEM encoded file containing your private key and certificate
- `webid.p12` (*optional*) - a P12 encoded file, for loading into Firefox
- A snippet of a RDF/XML encoded FOAF document to STDOUT
