## Overview

Sprint Poker is a full-stack collaborative estimation application for agile teams. It synchronizes a Planning Poker session without manual page refreshes, keeping participants aligned throughout the round.

Users can create and share rooms, add tasks, vote simultaneously and reveal consolidated results with averages, vote groups and a suggested Fibonacci estimate.

## Features

- Room creation and sharing, with voting participants and spectators.
- Real-time voting, vote removal, result reveal and new rounds.
- Task creation, editing, selection, deletion and CSV export.
- Local participant identity persistence and visual event feedback.

## Architecture and engineering decisions

Two independent applications make up the project:

- **Backend:** Java and Spring Boot, responsible for the domain, canonical room state, voting rules and STOMP broker.
- **Frontend:** Angular, with standalone components, signals, services and local UI state.

Communication separates initial state loading from continuous updates. REST handles room creation, joining and initial state hydration. STOMP over WebSocket distributes round events per room.

| Channel | Responsibility |
|---|---|
| REST | Create, join and query rooms |
| WebSocket / STOMP | Voting, tasks and participant events |
| `/topic/planning/{roomId}` | Event distribution per room |

### Room state and lifecycle

The room repository uses an in-memory `ConcurrentHashMap`. This deliberately reduces complexity and focuses on real-time collaboration. The trade-off is that sessions do not survive a server restart.

When the final participant leaves, the room receives a 10-minute expiration period. If someone returns during that period, expiration is canceled; otherwise, a scheduler removes the room.

## Observability and quality

HTTP and STOMP flows use correlation IDs to connect events and logs. Separate exception handlers cover each channel. Frontend and backend have Dockerfiles and separate GitHub Actions pipelines; the backend runs a Gradle build, and both publish images according to the configured workflows.

**Stack:** Java 25, Spring Boot 4, Angular 21, TypeScript, WebSocket, STOMP, Tailwind CSS, Gradle, Docker and GitHub Actions.

## Local development

Backend:

```bash
cd backend
./gradlew bootRun
```

Frontend, in another terminal:

```bash
cd frontend
npm install
npm start
```

The UI defaults to `http://localhost:4200` and the API to `http://localhost:8080`. The original README details Docker execution, REST and STOMP contracts, and all collaboration events.
