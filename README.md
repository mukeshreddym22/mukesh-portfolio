# Mukesh Reddy Godumagadda — Portfolio

Personal portfolio for Mukesh Reddy Godumagadda, a Senior Java Backend Engineer based in Toronto, Ontario, Canada. The site highlights his professional experience, technical skills, selected work, resume, and contact details.

## Technology

- React 19 and JavaScript
- Vite 7
- Tailwind CSS
- Framer Motion
- Lucide React

Use Node.js 20.19 or newer, or 22.12 or newer, with npm.

## Run locally

```bash
npm install
npm run dev
```

Vite prints a local URL in the terminal, usually `http://localhost:5173`.

## Available commands

```bash
npm run dev      # Start the development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Project structure

```text
public/                 Static assets, profile photo, and downloadable resume
src/
  components/ui/        Reusable buttons, cards, and reveal components
  data/                 Profile, experience, skills, and selected-work content
  sections/             Navbar, hero, about, experience, skills, projects, contact, footer
  styles/               Theme and global styles
  App.jsx               Page composition
  index.css             Tailwind setup and shared component styles
index.html              Page metadata and document shell
```

## Updating portfolio content

- `src/data/profile.js` — name, headline, contact links, navigation, and introduction
- `src/data/experience.js` — roles, dates, locations, summaries, and technologies
- `src/data/skills.js` — skill categories and technologies
- `src/data/projects.js` — selected professional work
- `public/mukesh-reddy-profile.jpg` — profile photo displayed on the home page
- `public/Mukesh_Reddy_Godumagadda_Resume.pdf` — resume linked from the site

The selected-work cards describe professional contributions in generalized terms. They are not independent demonstration projects, and they omit confidential implementation details. Independent demo projects can be added here after they have been built and published separately.

## Attribution and reuse

This portfolio is adapted from the **Minimal Developer Portfolio** starter by [CodeTemplateLab](https://github.com/codetemplatelab/minimal-developer-portfolio). The original source repository did not show a license file when reviewed. Attribution is retained here; confirm reuse permission with the template owner before making this repository public or redistributing the adapted source.
