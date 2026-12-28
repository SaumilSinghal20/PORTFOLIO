# Saumil Singhal — React Portfolio

A responsive portfolio built with React and Vite. Content matches the current resume (CGPA 8.77, Prodigal AI experience) with four portfolio projects: CommunityLearn, CafeFlow AI, TruthLens and Career Quest (last). The resume page (public/resume.html) matches the updated one-page resume: CommunityLearn, CafeFlow AI, TruthLens.

## Development

Requires Node.js 22.13+.

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

Deploy the generated `dist` directory on any static hosting service. Vercel: choose Vite, build command `npm run build`, output `dist`. Netlify uses the same settings. For deployment under a GitHub Pages subdirectory, configure Vite's `base` option to match the repository path.

## Editing

- `src/main.jsx`: components, project content, skills, education, social links.
- `src/style.css`: responsive design, colors, typography, reduced-motion support.
- `public/resume.html`: printable resume page (Print / Save as PDF). The older PDF in public/ is superseded and no longer linked.

Project illustrations are custom CSS concept graphics, not screenshots of the actual applications. Expandable project notes link the live demos and state honest status (CafeFlow is a fictional demo cafe, Razorpay test mode). Fonts use Google Fonts with local system fallbacks.
