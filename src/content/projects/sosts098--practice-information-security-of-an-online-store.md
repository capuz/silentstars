---
repo: "sosts098/Practice-Information-Security-of-an-Online-Store"
name: "Practice-Information-Security-of-an-Online-Store"
description: "MUIV Shop: merch, additional courses, and event registration"
originalDescription: "Магазин МУИВ: мерч, дополнительные курсы и запись на мероприятия"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/sosts098/Practice-Information-Security-of-an-Online-Store"
homepage: "https://0alexlumin0.pythonanywhere.com/"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [61, 29]
topics: ["online-shop", "security"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-07T15:21:31Z"
lastCommitAt: "2026-12-14T09:55:25Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 51
maintainers: ["sosts098"]
openGraphImageUrl: "https://opengraph.githubassets.com/2d3bf0aff3d2f057cbbbe0ca2bd15307784568461d412094e4a2d59ead0ad0e2/sosts098/Practice-Information-Security-of-an-Online-Store"
---

# МУИВ Shop

The site accepts orders for merch of the Moscow Witte University, registration for short additional courses, and registration for events. A sweatshirt, a course, and an event go into one cart. The order number starts with `MV-`. No payment is processed on the site: the manager confirms the order by phone. Pickup: Moscow, 2nd Kozhukhovsky proezd, building 12, bldg. 1.

The site was developed by Lukyanov Aleksandr Dmitrievich.

Live site: https://0alexlumin0.pythonanywhere.com/

## How to open it locally

Python 3.13 is required.

```
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py zapolnit
python manage.py runserver
```

After that the shop opens at http://127.0.0.1:8000/

The command `zapolnit` creates the three accounts listed below and resets their passwords.
