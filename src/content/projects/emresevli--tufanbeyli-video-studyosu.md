---
repo: "emresevli/tufanbeyli-video-studyosu"
name: "tufanbeyli-video-studyosu"
description: "Windows için yerel video üretim stüdyosu: senaryo, ses, görsel, montaj, YouTube. Boş kurulum, TR/EN bilgi çekme."
readmeQualityOk: true
url: "https://github.com/emresevli/tufanbeyli-video-studyosu"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-12-04T10:14:32Z"
lastCommitAt: "2026-12-04T20:29:20Z"
lastReleaseAt: "2026-12-04T20:31:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 27
maintainers: ["emresevli"]
openGraphImageUrl: "https://opengraph.githubassets.com/93fc5901b8412af506cae0590edee38fea190daaf3e755b801ae0cb33c3158d4/emresevli/tufanbeyli-video-studyosu"
---

# Tufanbeyli Video Stüdyosu

Windows için yerel çalışan bir video üretim paneli: senaryo, seslendirme, görsel, montaj ve YouTube'a yükleme tek yerde.
Next.js + Prisma (SQLite) panel, Electron masaüstü uygulaması olarak paketlenir. Her kurulum **boş** başlar;
hesaplarınızı (YouTube, ElevenLabs, OpenAI…) kendiniz bağlarsınız. İçinde hiçbir kişisel anahtar, oturum ya da veri yoktur.

*A local, Windows-based video production studio (script → voice → visuals → edit → YouTube upload). Every install starts empty;
you connect your own accounts. Interface is in Turkish; content and data fetching work in both Turkish and English.*

## Kurulum

### A) Hazır kurulum (önerilen)
1. [Releases](https://github.com/emresevli/tufanbeyli-video-studyosu/releases/latest) sayfasından **`tufanbeyli-video-studyosu-masaustu-setup-1.0.3.exe`** (Setup) dosyasını indirin.
2. Çalıştırın. Windows "Bilinmeyen yayıncı" derse **Ek bilgi → Yine de çalıştır** (uygulama imzasızdır).
3. İlk açılışta eksik bileşenler (FFmpeg, Python + yerel ses sunucuları, Whisper) GitHub Releases'ten,
   ses modelleri Hugging Face'ten kendiliğinden iner. Yarıda kalırsa kaldığı yerden devam eder.
