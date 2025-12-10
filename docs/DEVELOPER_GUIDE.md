# Vue Jobs Demo – Developer Guide

## 1. Overview
This project is a Vue 3 + Vite single-page application that showcases job listings with client-side routing and Tailwind-based styling. It renders shared layout elements (e.g., `Navbar`) in `App.vue`, while route components are swapped in via `<RouterView />`, keeping navigation snappy without page reloads. 

## 2. Prerequisites
- **Node.js** `^20.19.0` or `>=22.12.0` (enforced via `package.json` `engines`).
- **npm** (ships with Node) to install dependencies and run scripts.
- Optional: **VS Code** with the **Vue (Official) extension** for IDE support.

## 3. Installation & Scripts
```bash
# install dependencies
npm install

# start Vite dev server (http://localhost:5173 by default)
npm run dev

# production build
npm run build

# preview production build
npm run preview

# mock API (json-server exposes jobs at http://localhost:5000/jobs)
npm run serevr
```
> `json-server` is listed under `dependencies` to provide a quick mock backend when needed. The misspelled script name (`serevr`) matches `package.json` intentionally. @package.json#9-24

## 4. Project Entry Points
| File | Purpose |
| --- | --- |
| `src/main.js` | Creates the Vue app, registers the router, and mounts to `#app`. @src/main.js#1-12 |
| `src/App.vue` | Wraps global UI (navbar) and renders the active view via `<RouterView />`. @src/App.vue#5-14 |

## 5. Routing
`src/router/index.js` configures four routes using Vue Router 4: @src/router/index.js#1-34
1. `/` → `HomeView`
2. `/jobs` → `JobsView`
3. `/jobs/:id` → `JobView` (detail placeholder)
4. `/:catchAll(.*)` → `NotFoundView`

Adding a route:
1. Create a view component in `src/views`.
2. Import it in `src/router/index.js`.
3. Append a new route object with `path`, `name`, and `component`.

## 6. Views
| View | Description |
| --- | --- |
| `HomeView.vue` | Landing page composed of `Hero`, `HomeCards`, and a limited `JobListings` section. @src/views/HomeView.vue#1-11 |
| `JobsView.vue` | Shows the full list via `JobListings`. @src/views/JobsView.vue#1-6 |
| `JobView.vue` | Placeholder layout for a single job detail; currently hard-coded content to be wired to actual data later. |
| `NotFoundView.vue` | Simple 404 page with a CTA back to `/`. |

## 7. Core Components
| Component | Notes |
| --- | --- |
| `Navbar.vue` | Uses `<RouterLink>` for client routing and an `isActiveLink` helper (via `useRoute`) to highlight the active page. @src/components/Navbar.vue#1-55 |
| `Hero.vue` | Static hero banner (props configurable). |
| `HomeCards.vue` | Two CTA cards linking to `/jobs` and `/jobs/add` via `<RouterLink>`. @src/components/HomeCards.vue#1-34 |
| `JobListings.vue` | Imports JSON data, exposes `defaultLimit` & `showButton` props, and toggles visible jobs via internal refs. @src/components/JobListings.vue#1-52 |
| `JobListing.vue` | Renders a single job card; includes a `<RouterLink>` to `/jobs/{id}` and expandable description text. |
| `Card.vue` | Simple wrapper slot with configurable background (used by `HomeCards`). |

## 8. Data Source
- `src/jobs.json` holds seed job data consumed directly by `JobListings`. Replace with API calls (e.g., to `json-server`) for dynamic data.
- When using the mock API, swap the local JSON import for `fetch('http://localhost:5000/jobs')` inside `JobListings.vue` and populate the `jobs` ref asynchronously.

## 9. Styling
- Tailwind CSS is already configured (`tailwind.config.js`, `postcss.config.js`, and `src/assets/main.css`).
- Components use utility classes directly; feel free to extend the Tailwind config for custom palettes or spacing scales.

## 10. Extending the App
1. **Add a new job form**: create `src/views/AddJobView.vue`, register the `/jobs/add` route, and hook the navbar link to it.
2. **Wire job detail view**: fetch a job by `id` (either from `jobs.json` or API) inside `JobView.vue`, then display real data instead of placeholders.
3. **Global state**: if job data needs to be shared/reactive across views, migrate from static JSON to a composable or Pinia store.

---
Feel free to duplicate this guide for onboarding or adapt it into your repository’s main README.

## 11. Mock API
- `json-server` is listed under `dependencies` to provide a quick mock backend when needed. The misspelled script name (`serevr`) matches `package.json` intentionally. @package.json#9-24
