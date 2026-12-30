## Overview

Forge is a free, installable workout app that requires no account. It combines workout planning, set logging and progress tracking in a mobile-first experience.

After the first online visit, the application works offline. Data stays with the user, without requiring a server to start or complete a workout.

## Features

- Exercise library organized by muscle group and equipment, and customizable workout routines.
- Live set, weight and repetition logging, with workout and rest timers.
- Free workouts, resuming interrupted sessions and manually logging completed workouts.
- Workout history, personal records, weight and volume progression, consistency and body weight tracking.
- JSON backup and restoration, with validation before replacing local records.

## Architecture and engineering decisions

Forge is a **local-first Progressive Web App (PWA)**. React and TypeScript structure the interface; Vite and Vite PWA produce the build, manifest and service worker.

The storage layer uses IndexedDB with versioned migrations. The service worker keeps application assets available offline.

### History independent from routines

A completed workout is preserved as a snapshot. Editing or deleting a routine does not change previously recorded sessions. Timers are recalculated from start and end timestamps when a session resumes.

### Data integrity

Backups transfer workout history across installations. Restoration validates the file, presents a preview and replaces data in a single transaction.

## Code organization

| Module | Responsibility |
|---|---|
| `src/app/` | Initialization, routes, shell and splash |
| `src/features/` | Workout, routine, exercise and progress journeys |
| `src/storage/` | IndexedDB, migrations and backup |
| `src/design-system/` | Reusable components |
| `cypress/` | End-to-end tests and offline scenarios |

## Quality and delivery

The repository includes product, architecture, design system and testing documentation. GitHub Actions runs lint, type checking, builds and Cypress end-to-end tests. Production-build scenarios also validate offline behavior, onboarding and backup.

**Stack:** React, TypeScript, Vite, Tailwind CSS, React Router, IndexedDB, Vite PWA, Lottie, Cypress and GitHub Actions.

## Local development

Requirements: Node.js 24 and Yarn Classic 1.22.22.

```bash
git clone https://github.com/julioceno/forge.git
cd forge
yarn install --frozen-lockfile
yarn dev
```

The application provides `/` (landing), `/app` (workout) and `/design-system` (component catalog). See the original README for full testing commands and platform-specific installation instructions.
