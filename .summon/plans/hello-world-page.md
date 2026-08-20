---
status: implemented
title: Hello World Page
---

1. Create the project entry point at `src/main.tsx` that mounts the React app into the page root and imports the single stylesheet once. Expected outcome: the app boots in the browser with no console errors.

2. Create `index.html` at the project root with a single mount element and a script reference to `src/main.tsx`. Expected outcome: Vite serves a working shell page.

3. Set up the build config in `vite.config.ts` with the React plugin, the Tailwind CSS v4 Vite plugin, the TanStack Router Vite plugin (file-based routing pointing at `src/routes`), and the `@/` path alias for `src/`. Expected outcome: routes are auto-generated and Tailwind classes work.

4. Add TypeScript configuration in `tsconfig.json` (and `tsconfig.node.json` if needed) including the `@/*` path mapping to `src/*`. Expected outcome: imports resolve cleanly with no type errors.

5. Create `src/styles/global.css` containing only the Tailwind import line. Expected outcome: utility classes are available app-wide.

6. Create the app shell route at `src/routes/__root.tsx` with a full-height centered layout container and an outlet for page content. Expected outcome: any page renders centered on screen.

7. Create the home route at `src/routes/index.tsx` that displays a large, bold "Hello World" heading, centered horizontally and vertically, with a short muted subtitle line beneath it. Expected outcome: visiting the site root shows "Hello World" centered on the page.

8. Add a light background with generous spacing and readable typography scaling for small and large screens in the home route styling. Expected outcome: the greeting looks clean and legible on both phone and desktop widths.

9. Verify the running app: the root URL loads, "Hello World" is visible and centered, and no errors appear in the browser console. Expected outcome: a finished, working hello world webpage.
