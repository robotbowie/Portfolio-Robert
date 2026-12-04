# Robert Bowie AI Engineer Portfolio

A buildless, static portfolio starter. The site is intentionally data driven so project case studies can be added without changing the page layout.

## Preview

Open `dist/index.html` in a browser. The page uses only local HTML, CSS, JavaScript, and inline SVG; there are no package installs or external assets.

## Build the robot guide

The portrait is a still image. The guide's selectable answers live in `src/robot.ts`. With TypeScript installed, run `tsc -p tsconfig.json` from this directory after editing the guide. The browser uses the compiled `dist/robot.js`.

## Add a project

Edit `dist/projects.js` and add a project object to `projects`. Fields are `title`, `summary`, `kind`, `stack` (array), `outcome`, and optional `links` (array of `{label, href}`). Remove the empty state copy in `dist/app.js` only after adding real projects.

## Site plan

See [PORTFOLIO_PLAN.md](PORTFOLIO_PLAN.md) for the content plan and the information needed to turn each placeholder into a case study.

## Hosting

The static output is `dist/`. `.openai/hosting.json` connects this source to the private Sites draft.
