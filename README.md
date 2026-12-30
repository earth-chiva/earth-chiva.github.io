<img src="assets/icon.svg" width="64" height="64" alt="">

# profile

Personal profile site built with [Astro](https://astro.build) and Tailwind CSS, replicating <https://earth-chiva.github.io/>.

## Pages

Pages are MDX (`src/pages/*.mdx`), built from the components in `src/components`.

- `/` – profile, education, work experience, side job
- `/diary` – student testimonials
- `/th/` and `/th/diary` – Thai versions of the same pages

## Languages

English is the default locale (no URL prefix) and Thai lives under `/th/`, using Astro's i18n routing. Each language has its own MDX page, so a new page needs a file in `src/pages/` and one in `src/pages/th/`. Shared UI strings (nav labels, aria labels) are in `src/i18n.ts`. The EN/TH switch in the header links to the same page in the other language.

## Commands

| Command           | Action                              |
| :---------------- | :---------------------------------- |
| `npm install`     | Install dependencies                |
| `npm run dev`     | Start the dev server                |
| `npm run build`   | Build the static site to `./dist/`  |
| `npm run preview` | Preview the production build        |

Created in [T3 Code](https://t3.codes).
