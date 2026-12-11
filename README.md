# usamaniaz219.github.io

Source for my portfolio site: **https://usamaniaz219.github.io**

It covers my work as an AI/ML engineer: RAG and agentic systems, computer vision, and AI inference infrastructure, with experience, projects and contact links.

## Built with

- [Astro](https://astro.build/) (static site generator)
- [Tailwind CSS](https://tailwindcss.com/)
- TypeScript
- Deployed to GitHub Pages by GitHub Actions on every push to `main`

The layout started from Ryan Fitzgerald's [DevPortfolio](https://github.com/RyanFitzgerald/devportfolio) template.

## Editing content

All content lives in [`src/config.ts`](src/config.ts): name and title, about text, skills, projects, experience, education and social links. Project architecture images are in `public/projects/`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build in dist/
```

## License

MIT, as in the original template.
