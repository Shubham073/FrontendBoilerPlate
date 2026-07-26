# Frontend Boilerplate

React + Vite + TypeScript starter with a production-oriented baseline:

- Material UI + MUI X with a centralized theme
- Redux Toolkit store with thunk-driven async flow
- Axios API utility with shared error handling
- Responsive app shell: top app bar + hamburger + collapsible sidebar
- React Router with nested route layout
- Vitest + Testing Library unit test setup
- ESLint + Prettier with Husky pre-commit checks

## Runtime

- Node.js: latest active LTS (project runs on Node 24+)
- npm: 11+

Use `.nvmrc` to align local runtime:

```bash
nvm use
```

## Quick Start

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` start dev server
- `npm run build` typecheck and production build
- `npm run preview` preview built app
- `npm run lint` run ESLint
- `npm run lint:fix` auto-fix lint issues
- `npm run typecheck` run TypeScript project checks
- `npm run test` run Vitest in watch mode
- `npm run test:run` run tests once
- `npm run test:ui` launch Vitest UI

## Pre-commit Quality Gate

Pre-commit hook runs:

1. `lint-staged` on changed files
2. full `npm run typecheck`

Install hooks after clone:

```bash
npm install
```

(`prepare` script configures Husky automatically.)

## Environment

Copy `.env.example` to `.env` and adjust as needed:

```bash
VITE_API_BASE_URL=https://jsonplaceholder.typicode.com
```

## Project Structure

```text
src/
  app/
    AppProviders.tsx
    AppRouter.tsx
  layout/
    MainLayout.tsx
  pages/
    DashboardPage.tsx
    UsersPage.tsx
    ReportsPage.tsx
    SettingsPage.tsx
    NotFoundPage.tsx
  routes/
    routeConfig.tsx
  services/
    httpClient.ts
    usersApi.ts
  store/
    hooks.ts
    store.ts
    slices/
      uiSlice.ts
      usersSlice.ts
    thunks/
      usersThunks.ts
  theme/
    theme.ts
  types/
    user.ts
  utils/
    constants.ts
    formatters.ts
    storage.ts
    validators.ts
  test/
    setupTests.ts
```

## Routing + Layout Behavior

- All main routes render inside `MainLayout`
- Hamburger toggles sidebar visibility via Redux `uiSlice`
- When collapsed, sidebar is fully hidden
- On mobile, sidebar is hidden by default and opens as temporary drawer

## Testing Scope Included

- `uiSlice` reducer behavior tests
- `fetchUsers` thunk success/error tests with mocked API layer

## Next Suggested Additions

- Authentication + protected routes
- API auth token interceptor
- Feature-based folder expansion for domain modules
- CI pipeline for lint/typecheck/test enforcement
