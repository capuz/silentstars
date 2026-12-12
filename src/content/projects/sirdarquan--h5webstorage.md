---
repo: "SirDarquan/h5webstorage"
name: "h5webstorage"
description: "Web Storage for Angular 2"
readmeQualityOk: true
url: "https://github.com/SirDarquan/h5webstorage"
homepage: "http://sirdarquan.github.io/h5webstorage"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [87]
topics: ["storage", "localstorage", "sessionstorage", "angular"]
stars: 37
forks: 10
openIssues: 0
closedIssues: 17
watchers: 7
contributors: 4
recentReleases: 0
createdAt: "2016-04-19T19:37:58Z"
lastCommitAt: "2026-12-12T18:51:00Z"
lastReleaseAt: "2016-12-08T01:31:09Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 100
undervaluedScore: 59
maintainers: ["SirDarquan", "web-flow"]
openGraphImageUrl: "https://opengraph.githubassets.com/60852596dbc4e8ab8522a5e6e641d31fbc58f605c04e6f6af92df3a1a06506b1/SirDarquan/h5webstorage"
---

# h5webstorage [][nvl]
#### HTML5 WebStorage API for Angular

- [Use](#use)
- [Overview](#overview)
  - [LocalStorage](#localstorage) (service)
  - [SessionStorage](#sessionstorage) (service)
  - [@StorageProperty](#storageproperty) (decorator)
  - [ConfigureStorage](#configurestorage) (function)
  - [Providers](#providers)
- [Testing](#testing)

## Use

1. Install the library:

   ```bash
   npm install h5webstorage
   ```

2. Register the providers in your application:

   **Standalone applications (Angular 15+ / v22 recommended):**
   ```typescript
   import { ApplicationConfig } from '@angular/core';
   import { provideWebStorage } from 'h5webstorage';

   export const appConfig: ApplicationConfig = {
     providers: [provideWebStorage()],
   };
   ```

   **or with NgModule applications:**
   ```typescript
   import { NgModule } from '@angular/core';
   import { WebStorageModule } from 'h5webstorage';

   @NgModule({
     imports: [WebStorageModule.forRoot()],
   })
   export class AppModule {}
   ```

3. Inject the service into your class and use:
