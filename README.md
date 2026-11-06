# Lorenz Carceler — Portfolio

Personal portfolio of **Lorenz Nicor Carceler**, BS Information Technology student at STI College Caloocan and full-stack developer (Node.js, Express.js, MySQL).

Built with **React + Vite**, with a light/dark theme, scroll animations, a project case-study view and a certificates gallery.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Editing content

All text, links, projects, skills and certificates live in [`src/data/portfolio.js`](src/data/portfolio.js).
Images go in `public/images/`. Leave a URL empty (`""`) to hide its button.

## Structure

```
src/
  components/   one file per section (Hero, About, Achievements, Skills, Projects, Featured, Contact)
  data/         portfolio.js — all site content
  index.css     styles and light/dark theme tokens
public/
  images/       portraits, project screenshots, certificate images
  certificates/ certificate PDFs
```

edit or add 
git add -A
git commit -m "describe what changed"
git push
