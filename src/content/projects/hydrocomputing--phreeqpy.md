---
repo: "hydrocomputing/phreeqpy"
name: "phreeqpy"
description: "PhreeqPy: Python Tools for PHREEQC"
readmeQualityOk: true
url: "https://github.com/hydrocomputing/phreeqpy"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 10
forks: 1
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2024-06-07T13:24:51Z"
lastCommitAt: "2026-12-29T13:51:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 71
maintainers: ["pya"]
openGraphImageUrl: "https://opengraph.githubassets.com/cca23630cf8d34a629940457706606be040d1ef81b0ce82130ce7f7deb8b8c23/hydrocomputing/phreeqpy"
---

# PhreeqPy: Python Tools for PHREEQC

PhreeqPy gives Python access to the geochemical simulation program
[PHREEQC](https://www.usgs.gov/software/phreeqc-version-3) of the USGS:

* IPhreeqc runs PHREEQC input and returns the results, without files.
* PhreeqcRM calculates the reactions in many cells for transport models.

It runs on Linux, macOS, and Windows.

**[Documentation](https://phreeqpy.readthedocs.io/)** with tutorials for both

## Installation

PhreeqPy needs Python 3.13 or later. PHREEQC and its databases are included, and there is
nothing to configure. Install it from PyPI:

    pip install phreeqpy

or as a conda package:

    conda install -c hydrocomputing -c conda-forge phreeqpy

## Example

    from phreeqpy.iphreeqc.phreeqc_dll import IPhreeqc

    phreeqc = IPhreeqc(auto_load_database=True)
    phreeqc.run_string("""
    SOLUTION 1
    SELECTED_OUTPUT
        -reset false
        -pH
    END
    """)
    print(phreeqc.get_selected_output_array())

This uses the included database `phreeqc.dat` and prints `[['pH'], [7.0]]`.
