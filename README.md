# Hillside School Website

A modern React + TypeScript landing website for Hillside School, built with Vite and Tailwind CSS.

## Overview

This project is a responsive school website for Hillside School, showcasing:
- Home, Admissions, Academics, About, and Contact pages
- Animated hero and feature sections
- Leadership and values displays
- Smooth scrolling and reveal transitions
- Tailwind-based responsive layout with rich imagery

## Built With

- React 19
- Vite 7
- TypeScript
- Tailwind CSS
- GSAP
- Lenis
- Lucide React icons
- React Router DOM

## Project Structure

- `app/` — main frontend application
- `app/src/` — React source files
- `app/public/` — static assets used by the site
- `images/` — top-level image assets included in the repository
- `package.json` — root scripts that run the app from `app/`

## Getting Started

### Prerequisites

- Node.js 20.x or later
- npm 10.x or later

### Install Dependencies

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Then open the local Vite URL shown in the terminal.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Available Scripts

- `npm run dev` — start the Vite development server
- `npm run start` — alias for `npm run dev`
- `npm run build` — compile TypeScript and build the production bundle
- `npm run lint` — run ESLint against the app source
- `npm run preview` — preview the production build locally

## Notes

The site is configured as a monorepo-style root repository with the actual frontend app inside `app/`. Root scripts automatically run the Vite app from that folder.

## Contributing

Contributions are welcome. Please open an issue or submit a pull request with improvements for content, accessibility, or performance.

## License

This repository does not include a license file. Add one if you want to publish this project with an open source license.
