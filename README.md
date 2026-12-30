# Portfolio

Personal portfolio site — Prashant Kumar, third-year Computer Science and
Engineering student at Sir M. Visvesvaraya Institute of Technology, Bengaluru.

Live at **https://privatepcc-gitlab.github.io/portfolio/**

## What's here

Plain HTML, CSS and JavaScript — no framework, no build step. Open
`index.html` in a browser and it runs.

```
index.html              markup and copy
css/style.css           all styling, including the responsive layout
js/main.js              menu, scroll highlighting, certificate viewer, copy buttons
assets/certificates/    certificate images
```

## Sections

- **Work** — [Job Hunt](https://github.com/privatepcc-gitlab/nowkri), a resume to
  job-title matcher built with FastAPI and React, and
  [Spendly](https://github.com/privatepcc-gitlab/spendly), a Flask expense tracker.
- **Skills** — languages, web and tooling.
- **Certificates** — Cisco Networking Academy and Simplilearn SkillUp courses.
  Selecting one opens the full certificate.

## Notes

The layout uses a sticky side rail on screens wider than 62rem and a collapsing
top bar below that. Motion is limited and `prefers-reduced-motion` is respected.
