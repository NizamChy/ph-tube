# PH Tube

[![CI](https://github.com/NizamChy/ph-tube/actions/workflows/ci.yml/badge.svg)](https://github.com/NizamChy/ph-tube/actions/workflows/ci.yml)

Free animated short films, picked by how much time you have.

**[Live site](https://ph-tube-films.netlify.app)**

## Features

- Move the slider to your free minutes, and only films that fit stay on the page.
- Filter by kind, sort by views, date or length, and search.
- The filters are part of the address, so a list can be shared.
- A page for every film, playing from YouTube.
- A blog page with three JavaScript questions.

## Tech stack

React, TypeScript, Vite, Tailwind CSS, React Router, Vitest, ESLint and Prettier. Hosted on Netlify. There is no server or database.

## Getting started

You need Node.js 22.

```bash
git clone https://github.com/NizamChy/ph-tube.git
cd ph-tube
npm install
npm run dev
```

Open `http://localhost:5173`. No configuration is needed.

## The films

The first version took its videos from a course API that no longer exists. This version lists sixteen open films by [Blender Studio](https://studio.blender.org/films/). To add one, edit `src/lib/films.ts`. The view counts were read from YouTube on 30 December 2026 and do not update by themselves.

## Checks

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
```

GitHub Actions runs the same checks on every pull request.
