---
repo: "mahmoudEwiis/Inventory-Management-System"
name: "Inventory-Management-System"
description: "Bilingual (English/Arabic, RTL) inventory management web app built with .NET 10, ASP.NET Core Razor Pages, EF Core and SQL Server using Clean Architecture. Product, category and supplier management, stock tracking, dashboard, reports, CSV export and secure sign-in."
readmeQualityOk: true
url: "https://github.com/mahmoudEwiis/Inventory-Management-System"
homepage: "https://inventory-ms.runasp.net/"
language: "C#"
languages: ["C#", "HTML"]
languagePcts: [56, 26]
topics: ["asp-net-core", "csharp", "inventory-management", "razor-pages", "aspnet-identity", "bootstrap", "clean-architecture", "datatables", "dotnet", "entity-framework-core"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-21T18:05:45Z"
lastCommitAt: "2026-12-22T20:24:48Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 31
maintainers: ["mahmoudEwiis"]
openGraphImageUrl: "https://opengraph.githubassets.com/2dfc66dc40e1df6b6f51f7d63d79a9c6b4e54dba3decbaf591464f88a00ced86/mahmoudEwiis/Inventory-Management-System"
---

# Inventory Management System

A web app for tracking products and stock levels, built with **ASP.NET Core Razor Pages** on **.NET 10** using **Clean Architecture**.

It started as a rework of [BookListRazor](https://github.com/mkassm/BookListRazor) (a small Razor Pages CRUD project): the same features, rebuilt around products and stock, split into layers, and given a full UI design.

## Features

- **Dashboard** (the home page): totals, stock status split, the most urgent products to reorder, products per category and quick links to add a product, category or supplier.
- **Categories**: add, edit and delete categories; products pick theirs from a dropdown. A category that still has products can't be deleted.
- **Suppliers**: add, edit and delete suppliers with optional contact person, email and phone; products pick theirs from a dropdown. A supplier that still has products can't be deleted.
- **Reports**: total stock value, stock value per category, and a reorder list (Low Stock and Out of Stock products, a suggested order quantity and the supplier's contact details).
