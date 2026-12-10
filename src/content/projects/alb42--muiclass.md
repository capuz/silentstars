---
repo: "alb42/MUIClass"
name: "MUIClass"
description: "Wrapper to use Amiga MUI Objects with standard Pascal objects"
readmeQualityOk: true
url: "https://github.com/alb42/MUIClass"
language: "Pascal"
languages: ["Pascal"]
languagePcts: [99]
stars: 9
forks: 4
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2018-01-22T20:58:36Z"
lastCommitAt: "2026-12-09T10:36:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 99
undervaluedScore: 56
maintainers: ["alb42"]
openGraphImageUrl: "https://opengraph.githubassets.com/7685a0b987d5345bf198102cca38fd0fe6cfd7498c194178a88c7746457cfcf5/alb42/MUIClass"
---

# MUIClass
Wrapper to use Amiga MUI Objects with standard Pascal objects

## Units
Dokumentation created from the docu folder: <a href="http://build.alb42.de/MUIClass/html/">MUIClass Docu</a><BR>
Binaries (IDE, examples, units) for all Amiga systems: <a href="http://build.alb42.de/MUIClass/">MUIClass Binaries</a><BR>

## Basic usage

Make a new class for your Window.
type
  TMyWindow = class(TMUIWindow)
  end;
var
  Win: TMyWindow;
In your main routine, create your window class.
Win := TMyWindow.Create;
Set some properties, for example the window title text.
Win.Title := 'Test Window';
Create some contents for the Window, for example a Button and a Text with some properties.
Text := TMUIText.Create;
Text.Contents := 'Not Clicked';
Button := TMUIButton.Create;
Button.Contents := 'Click me';
Now connect both to the Window by assigning the Parents to the window.
The order of Parent assignment defines the order in the Window later. By default the window aligns the Items vertically, one over the other (By setting  <code>Win.Horizontal := True;</code> you get them side by side).
