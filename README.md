# React Machine Coding Lab

A Vite + React workspace for implementing the 50 frontend machine-coding exercises in the companion workbook.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Project structure

```text
src/
  components/       # Shared UI components
  data/
    exercises.js    # Exercise catalog
  exercises/
    <exercise-slug>/ # Implement each challenge here
  App.jsx           # Exercise browser and progress tracker
  main.jsx
  styles.css
```

## Workflow

1. Pick an exercise from the left sidebar.
2. Create its folder under `src/exercises/<exercise-slug>/`.
3. Implement the challenge in a component, for example `src/exercises/traffic-light/TrafficLight.jsx`.
4. Add a local preview/route or import the component into your exercise runner as you build it.
5. Change its status in the UI: `Not started`, `In progress`, `Review`, or `Done`.

Progress is stored in browser `localStorage` under `react-machine-coding-lab-progress`.

## Suggested per-exercise structure

```text
src/exercises/traffic-light/
  TrafficLight.jsx
  traffic-light.css
  README.md
```

Use one folder per exercise. Keep shared reusable components in `src/components/`.

## Useful commands

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Notes

- The exercise catalog is in `src/data/exercises.js`.
- The starter includes the exercise browser and task-progress UI. The individual challenge implementations are intentionally left for practice.
- The progress tracker is local to the browser; it is not synced across devices.
# react-machine-codeing-lab
