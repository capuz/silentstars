---
repo: "sadegh1379/persian-wheel-datepicker"
name: "persian-wheel-datepicker"
description: "modern wheel datepicker"
readmeQualityOk: true
url: "https://github.com/sadegh1379/persian-wheel-datepicker"
homepage: "https://persian-wheel-datepicker.vercel.app/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [72]
stars: 48
forks: 2
openIssues: 2
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-07-26T19:35:26Z"
lastCommitAt: "2026-12-13T19:22:59Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 37
maintainers: ["sadegh1379"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c7290468900e051aa42fbf9f10213fafa85d15c700dcfbffd7b1a9db3bb322b/sadegh1379/persian-wheel-datepicker"
---

React wheel pickers for Jalali and Gregorian dates and 24-hour time. Both pickers support keyboard navigation, right-to-left layouts, and configurable dialogs.

## Demos

## Quick start

```bash
npm install persian-wheel-datepicker
```

Import the stylesheet once, alongside the picker components or at your app's entry point.

```tsx
import { useState } from 'react';
import { WheelDatePicker, WheelTimePicker } from 'persian-wheel-datepicker';
import 'persian-wheel-datepicker/dist/index.css';

export default function AppointmentPickers() {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('14:30');

  return (
    <>
      <WheelDatePicker
        calendarType="jalali"
        value={date}
        onChange={setDate}
        input={{ label: 'Appointment date' }}
      />
      <WheelTimePicker
        locale="en"
        value={time}
        onChange={setTime}
        input={{ label: 'Appointment time' }}
      />
    </>
  );
}
```
