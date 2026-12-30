# Dispatch Console

A last-mile delivery console with two roles. The dispatch manager assigns parcels and sets priorities. The driver orders the route, checks each parcel and records the result.

Live preview: https://dispatch-console-ruby.vercel.app

## Demo accounts

| Role             | Email                  | Password          | Opens        |
| ---------------- | ---------------------- | ----------------- | ------------ |
| Dispatch manager | `admin@dispatch.demo`  | `Demo-rODFBF2USJ` | `/admin`     |
| Delivery driver  | `driver@dispatch.demo` | `Demo-vmLU2vus0P` | `/workspace` |

The login page has a button that fills in each account.

**To see live sync:** open the app in two tabs of the same browser, sign in as the manager in one and the driver in the other, then assign a shipment. Logins are kept per tab, so both stay signed in.

## Run it locally

You need [Bun](https://bun.sh) 1.3 or newer.

```bash
bun install
cp .env.example .env
bun run dev
```

Then open http://localhost:5173.

### Firebase setup

1. Create a project in the [Firebase console](https://console.firebase.google.com) and enable **Authentication > Email/Password**.
2. Register a web app and copy its config into `.env`.
3. Choose the two demo passwords in `.env`.
4. Run `bun run setup:demo`. It creates `admin@dispatch.demo` and `driver@dispatch.demo`, and saves the driver's User UID in `VITE_DRIVER_UID`. Shipments are assigned to this id.

| Variable                    | Value                                      |
| --------------------------- | ------------------------------------------ |
| `VITE_FIREBASE_API_KEY`     | `apiKey` from the web app config           |
| `VITE_FIREBASE_AUTH_DOMAIN` | `authDomain`                               |
| `VITE_FIREBASE_PROJECT_ID`  | `projectId`                                |
| `VITE_FIREBASE_APP_ID`      | `appId`                                    |
| `VITE_DRIVER_UID`           | User UID of `driver@dispatch.demo`         |
| `VITE_DEMO_ADMIN_PASSWORD`  | Filled in by the Admin button on `/login`  |
| `VITE_DEMO_DRIVER_PASSWORD` | Filled in by the Driver button on `/login` |

### Scripts

| Command              | What it does                      |
| -------------------- | --------------------------------- |
| `bun run dev`        | Start the development server      |
| `bun run test`       | Run the tests with Vitest         |
| `bun run lint`       | Lint with oxlint                  |
| `bun run build`      | Type check and build to `dist`    |
| `bun run setup:demo` | Create the demo users in Firebase |
| `bun run format`     | Format with Prettier              |

## Stack

React 19, TypeScript, Vite, Material UI, Redux Toolkit, React Router, Firebase Authentication, dnd-kit, Zod, Sonner and Vitest.

## Structure

```
app/            Routes: login, workspace and admin pages, layout, router, providers
scripts/        Demo user setup
src/
  components/   UI, grouped by page, with shared parts in components/shared
  data/         Fixed values: demo accounts, statuses, priorities
  hooks/        Typed Redux hooks, seeding, drag sensors
  interface/    TypeScript types
  lib/          Firebase, DummyJSON, form schemas, formatting, drag calculations, theme
  store/        Redux slices, selectors, seeding thunk, persistence
```

`@/` points to `src/`, and `@/app/` points to `app/`.

## How it works

**Seeding.** If nothing is saved, a thunk fetches 25 users and 20 carts from DummyJSON and pairs cart N with user N, which gives 20 shipments. The first three start in the driver's route so the workspace is not empty.

**State.** Shipments are normalized with `createEntityAdapter`. Every change to an assignment, status or position goes through one slice, which renumbers `routeOrder` so a route is always 1, 2, 3 with no gaps. KPIs, routes and filters are memoized selectors.

**Persistence and sync.** The shipments are saved to `localStorage` after each change. Other tabs receive the browser's `storage` event and update their own store.

**Route guards.** `RequireRole` and `GuestOnly` wrap the routes. They wait for Firebase to restore the session before deciding, so a refresh never flashes the login page.

**Drag and drop.** Cards can be dragged with a mouse, a long press on touch, or the keyboard (focus the handle, press Space, then the arrow keys). The board also has buttons to assign and return a shipment.

## Decisions and limits

- Delivered stops are locked, so a finished delivery is not moved by accident. The driver can undo it.
- Item subtotals are after discount, so they add up to the COD amount.
- Setting a status such as Delivered on an unassigned shipment also assigns it to the driver.
- Data lives in one browser. Two devices do not share changes, because the brief asks for no backend.
- Roles are checked in the client only. A production app would also enforce them on a server.
