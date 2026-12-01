# Pomodoro Timer
Fun little react.js microproject!

## Frontend checks

Use Node.js 24.23 or newer and npm. Install the locked tree with `npm ci`.
`npm start` runs the Vite development server on port 3000. The production build
is written to `build/`, which can be served by a static web server.

```sh
npm ci
npm audit --audit-level=low
npm run test:dependencies
npm test
npm run build
npm run test:serve
```
