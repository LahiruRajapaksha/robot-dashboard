# Robot Dashboard

[Planned architecture (Excalidraw)](https://link.excalidraw.com/readonly/Wjhx2p6KM1h5LEQGS6NF)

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

## Project progress

1. **Scaffolded the app.** Set up Angular with standalone components, routing, SCSS, and Vitest.
2. **Built the first dashboard screen.** Defined a TypeScript model for mock robots and rendered their names and statuses with Angular’s `@for`.
3. **Up next.** Add a keyboard-accessible status filter and show when each robot last reported. Then use Angular’s `HttpClient` to fetch outdoor temperature and humidity from Open-Meteo, with loading and error states.
4. **Later.** Add a login route with reactive forms and a server-side session.
