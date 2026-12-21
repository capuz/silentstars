---
repo: "isubas/ileti_merkezi"
name: "ileti_merkezi"
description: "A Ruby gem for communicating with the İleti Merkezi API"
readmeQualityOk: true
url: "https://github.com/isubas/ileti_merkezi"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [99]
topics: ["sms", "iletimerkezi", "sms-client", "turkey", "ruby", "text", "messaging"]
stars: 6
forks: 3
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2018-07-06T08:58:36Z"
lastCommitAt: "2026-12-21T19:45:11Z"
lastReleaseAt: "2020-09-15T11:25:16Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 77
undervaluedScore: 46
maintainers: ["isubas"]
openGraphImageUrl: "https://opengraph.githubassets.com/d9cb3b42421d0c40c46d87720df61bdf3b2da2b76113edc7f1e61971f1b742cf/isubas/ileti_merkezi"
---

# IletiMerkezi
iletimerkezi.com API'lerini kullanarak toplu sms gönderme ve raporlama
işlemlerini yapabilmek için hazırlanan Ruby istemcisidir.

- API dokümanı: https://www.toplusmsapi.com
- Desteklenen Ruby sürümleri: 2.4 - 4.0
- Sürüm notları: [CHANGELOG.md](https://github.com/isubas/ileti_merkezi/blob/HEAD/CHANGELOG.md) (1.x'ten geçiş için 2.0.0 notlarına bakınız)

## Kurulum

Bu satırı Gemfile dosyasına ekleyin.

```ruby
gem 'ileti_merkezi'
```

Ardından aşağıdaki komutu çalıştırın:

    $ bundle

Veya kendiniz aşağıdaki komut ile sisteme kurabilirsiniz:

    $ gem install ileti_merkezi

## Kullanım

### Yapılandırma

Rails uygulamanızda `config/initializers/ileti_merkezi_configure.rb` dosyası oluşturarak
aşağıdaki kodları içerisine yapıştırınız.

Eğer kimlik doğrulama işlemini kullanıcı adı ve parola üzerinden yapmak istiyorsanız username ve password bilgilerini,
token tabanlı yapmak istiyorsanız public_key ve secret_key bilgilerini doldurmanız gerekmektedir.

Bu dört alanda doldurulmuş ise sistem token tabanlı doğrulama yapacaktır.
