# Adrian Pelaez: portfolio

Personal portfolio of Adrian Pelaez, built with Angular 20 and Tailwind CSS 4.

**Live site:** https://adrianpt1991.github.io/my-portfolio/

## Development

You need Node.js 20.19 or later (or 22.12 or later). Google Chrome is needed to run the tests.

```bash
npm ci        # install the exact versions in package-lock.json
npm start     # http://localhost:4200, reloads when a file changes
```

| Command | What it does |
|---|---|
| `npm start` | Development server |
| `npm run build` | Production build, in `dist/my-portfolio/browser` |
| `npm test` | Unit tests, in watch mode |
| `npm test -- --watch=false --browsers=ChromeHeadless` | Unit tests once, as the CI runs them |
| `npm run images` | Regenerates the photo variants and the icons |

## Structure

```
images/              Originals. They are not published
scripts/images.mjs   Generates the images below from the originals
public/              Tab and home screen icons
src/
  index.html         Metadata, link previews, fonts and photo preload
  styles.css         Design tokens (colors, type scale) and global styles
  assets/            Images and CV
  app/
    layout/          Header and footer
    features/        One folder per section: hero, about, services, experience, projects, contact
    shared/          Animation helpers: the appReveal directive
```

## Adding a project

Add an object to `PROJECTS` in [projects.data.ts](src/app/features/projects/projects.data.ts). The order of the list is the order on the page, and the number, column and color of the card are calculated.

```ts
{
  id: 'my-project',            // unique, lowercase and with hyphens
  category: 'frontend',        // 'ai', 'frontend', 'fullstack' or 'side'
  tag: 'Freelance 2026',
  title: 'My project',
  description: 'What it is, in one or two sentences.',
  stack: ['Angular', 'TypeScript'],
  link: 'https://example.com', // optional: without it, the card has no external link
  caseStudy: {                 // optional: without it, the card opens the link
    problem: '...',
    role: '...',
    solution: '...',
    result: '...',             // optional
  },
},
```

Every project needs a `link`, a `caseStudy` or both. The page shows the first nine; the rest appear with "Show more". To add a category, edit `ProjectCategory` and `CATEGORIES` in the same file.

## Changing images

- **Photo:** replace `images/profile.webp` and run `npm run images`. It installs `sharp` on your machine without adding it to the project. If the new photo is framed differently, adjust `FACE` in [images.mjs](scripts/images.mjs), which crops the icons.
- **Link preview:** edit `images/social-card.html`, take a 1200x630 screenshot of it as JPEG and save it as `src/assets/images/social-card.jpg`.

Commit the generated files: GitHub Pages cannot resize images.

## Contributing and deployment

`main` is protected, so every change goes through a pull request.

1. Create a branch from an updated `main`: `git switch main && git pull && git switch -c feat/my-change`.
2. Commit using [Conventional Commits](https://www.conventionalcommits.org), such as `feat: add a project`.
3. Push the branch and open a pull request to `main`. The CI builds the site and runs the tests.
4. Merge it. [deploy.yml](.github/workflows/deploy.yml) builds `main` and publishes it to the `gh-pages` branch, which GitHub Pages serves a couple of minutes later.

The production build expects to live in `/my-portfolio/`. If the address changes, update `baseHref` in `angular.json` and the absolute URLs in `src/index.html`.
