# Gautami Prasad — Personal Portfolio

An editorial engineering portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Adding Your Portrait & Project Screenshots

1. **Personal Portrait:** Place your photograph at `public/media/portrait.jpg` (or `.jpeg`, `.png`, `.webp`). The Hero and About compositions automatically detect and frame it with zero code changes.
2. **Project Screenshots:** Drop genuine screenshots into `public/media/projects/` using:
   - `chakshu.png`
   - `anritya.png`
   - `reverse-engineering.png`
   - `nijakavach.png`
   - `ats-leaderboard.png` (`ats-architecture.png` and `ats-uml.png` are already included from GitHub)
   - `fitcheck.png`
   - `nano-silicon.png`

## Content Structure

All portfolio content lives in `src/data/`:

- `src/data/profile.ts` — Identity, positioning, links, and About section copy
- `src/data/projects.ts` — Primary and secondary projects with full case-study details
- `src/data/technologies.ts` — Categorized tools, technologies, and verified project evidence
- `src/data/research.ts` — Conference publication (INCODE 2026) and research explorations
- `src/data/journey.ts` — Community leadership, organizing experience, and hackathon milestones
- `src/data/exploring.ts` — Easy-to-update list for the "Currently Exploring" section
