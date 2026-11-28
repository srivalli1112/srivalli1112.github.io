# srivalli1112.github.io

My portfolio: **https://srivalli1112.github.io**

I'm a Computer Engineering sophomore at Purdue who likes the layer underneath: how chips are made, how they're laid out, and how AI actually runs on them. The site covers my work in **semiconductor systems** and **AI hardware & HPC**, with my research, hackathons, leadership and notes, all set against Indian block prints you can switch between (17 "art modes": Ajrakh, Kalamkari, Bandhani, Kairi and more).

**Built with:** React · TypeScript · Tailwind CSS · Three.js (the shader that dissolves between prints) · GSAP (scroll animation) · Vite

## What's inside
- A short home page: intro, the two focus areas, section blocks and contact
- A page per section, with page-by-page previews of my PMPP and ECE 20007 notes
- "What I'm reading today": one pick each from SemiAnalysis and The Deep View

## Editing
| To change… | Edit |
|---|---|
| Intro, links, résumé | `src/data/content.ts` → `profile` |
| Stories in each section | `src/data/content.ts` (`chapters`, `experienceStories`, `hackathonStories`, `leadershipRoles`, `sections`) |
| Art modes | `src/data/content.ts` → `modes`, colours in `src/index.css`, images in `public/art/bg/` |
| Résumé PDF | `public/media/Srivalli_Akella_Resume.pdf` |

## Run locally
```bash
npm install
npm run dev     # live preview at http://localhost:5173
npm run build   # final site in dist/
```

Every push to `main` rebuilds and publishes the site through GitHub Actions (`.github/workflows/deploy.yml`).

Background artwork comes from my Pinterest moodboard and belongs to its original creators; the Bandhani print is my own drawing.
