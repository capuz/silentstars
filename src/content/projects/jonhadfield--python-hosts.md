---
repo: "jonhadfield/python-hosts"
name: "python-hosts"
description: "a hosts file manager library written in python"
readmeQualityOk: true
url: "https://github.com/jonhadfield/python-hosts"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["python", "hostsfile", "hosts"]
stars: 133
forks: 32
openIssues: 0
closedIssues: 38
watchers: 6
contributors: 12
recentReleases: 2
createdAt: "2015-05-15T18:28:17Z"
lastCommitAt: "2026-12-17T11:28:21Z"
lastReleaseAt: "2026-12-17T10:55:55Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 85
undervaluedScore: 36
maintainers: ["jonhadfield"]
openGraphImageUrl: "https://opengraph.githubassets.com/dd1b26a8976ff6a2d4163269fcd41236c4ee1b4cad7ab37fa3eea2d69149c660/jonhadfield/python-hosts"
---

python-hosts
========

This is a python library for managing a hosts file.
It enables you to add and remove entries, import them from a file or URL and
query existing entries. Utility functions have been streamlined for easier
maintenance.
It remains compatible with Python 2.7 as well as modern Python 3 releases.

Documentation
-------------
The docs are hosted on RTD (Read The Docs) here:  
<http://python-hosts.readthedocs.org/en/latest/index.html>.

Changelog available [here](https://github.com/jonhadfield/python-hosts/blob/HEAD/CHANGELOG.md).

Installation
------------
pip install python-hosts

Example usage
------------
Create a ``Hosts`` instance and add an entry::

    from python_hosts import Hosts, HostsEntry
    hosts = Hosts(path='hosts_test')
    new_entry = HostsEntry(entry_type='ipv4', address='1.2.3.4', names=['www.example.com', 'example'])
    hosts.add([new_entry])
    hosts.write()

Import entries from a URL or file::

    hosts.import_url('https://example.com/hosts')
    hosts.import_file('extra_hosts')
    hosts.write()

Remove or query entries::

    hosts.remove_all_matching(name='example')
    hosts.exists(address='1.2.3.4')
