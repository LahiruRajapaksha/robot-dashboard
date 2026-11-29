# Robot Dashboard

Robot Dashboard is a personal Angular learning project inspired by dairy farm automation. It simulates a shift-start check where a farm operator can scan robot statuses and spot equipment that may need attention.

The current version displays simulated robots and their online, offline, or maintenance status. I’m building it to transfer my React and Next.js experience to Angular through a hands-on project.

## Run locally

Use Node.js 26.x with npm.

```bash
npm ci
npm start
```

Open [localhost:4200](http://localhost:4200/). Run `npm test -- --watch=false` to run the Vitest checks once.

## Current architecture

The browser loads the app shell. Angular starts the standalone root component, which supplies typed mock data to its template. The template renders a row for each robot with `@for` and tracks each row by robot ID.

```mermaid
flowchart TD
    HTML["index.html hosts app-root"]
    Main["main.ts starts Angular"]
    App["app.ts defines App and mock robot data"]
    Template["app.html renders robot rows"]

    HTML --> Main
    Main --> App
    App --> Template
```

## What I’m building next

1. Add an accessible status filter and last-reported timestamps. Use Angular signals to derive the visible list.
2. Add a login route and practise reactive forms and server-side sessions.
3. Connect the dashboard to an API and handle loading, errors, and stale robot data.

The [learning roadmap](README-learning.md) has the milestones and acceptance criteria.
