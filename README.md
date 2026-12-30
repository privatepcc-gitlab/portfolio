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
assets/certificates/    certificate images, shared by both designs
v1/                     the earlier design, kept at /v1/
```

The current design is dark with frosted-glass surfaces and a floating nav.
An earlier version — deep green, with a sticky side rail — is still live at
[/v1/](https://privatepcc-gitlab.github.io/portfolio/v1/).

## Sections

- **Work** — [Job Hunt](https://github.com/privatepcc-gitlab/nowkri), a resume to
  job-title matcher built with FastAPI and React, and
  [Spendly](https://github.com/privatepcc-gitlab/spendly), a Flask expense tracker.
- **Skills** — languages, web and tooling.
- **Certificates** — Cisco Networking Academy and Simplilearn SkillUp courses.
  Selecting one opens the full certificate.

## Notes

The nav is a floating blurred pill that collapses to a menu below 54rem.
Glass surfaces fall back to solid panels where `backdrop-filter` is unsupported.
Motion is limited to the hero entrance, and `prefers-reduced-motion` is respected.
