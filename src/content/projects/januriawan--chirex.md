---
repo: "januriawan/chirex"
name: "chirex"
description: "Sistem Pakar Diagnosa Penyakit Pada Ayam Menggunakan Metode Certainty Factor Berbasis Website Responsive"
readmeQualityOk: true
url: "https://github.com/januriawan/chirex"
language: "HTML"
languages: ["HTML"]
languagePcts: [56]
topics: ["pakar", "sistempakar", "certainty-factor", "php", "mysql", "skripsi", "forward-chaining"]
stars: 96
forks: 34
openIssues: 1
closedIssues: 1
watchers: 5
contributors: 1
recentReleases: 0
createdAt: "2019-03-27T03:33:59Z"
lastCommitAt: "2026-12-07T10:32:46Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 90
undervaluedScore: 25
maintainers: ["januriawan"]
openGraphImageUrl: "https://opengraph.githubassets.com/349325854a06e3d34b7fe756f3b5be60873f2ac2755110443f931f0f3731bb5c/januriawan/chirex"
---

# Chirex.1.0
> Sistem Pakar Diagnosa Penyakit Pada Ayam Menggunakan Metode Certainty Factor Berbasis Website Responsive.
>

## Donation

* Bagi yang ingin <b>berdonasi</b> untuk pengembangan sistem yang lain, boleh kirim ke saweria saya 
   * Saweria.co : [Donasi Sekarang](https://saweria.co/januriawan)
   * Siapapun, berapapun, saya ucapkan terimakasih sebanyak-banyaknya.

## Tampilan Chirex

### Diagnosis

### Riwayat

### Keterangan penyakit

### Info harga

### Login pakar

### Panel pakar

## Menjalankan Chirex secara lokal

Chirex menggunakan **Laravel 13**, **PHP 8.3 atau lebih baru**, dan **MySQL atau MariaDB**. Siapkan Composer dan ekstensi PHP `pdo_mysql`. [Persyaratan Laravel](https://laravel.com/docs/13.x/deployment#server-requirements)

### Siapkan database

Untuk instalasi baru, buat database kosong dan impor [spkayam(new).sql](https://github.com/januriawan/chirex/blob/HEAD/spkayam%28new%29.sql) melalui phpMyAdmin atau klien MySQL. Berkas ini berisi skema dan data contoh. Jika sudah memiliki database Chirex, langsung gunakan database tersebut.

Dari folder proyek, buat `.env` jika belum ada.

```sh
cp -n .env.example .env
```
