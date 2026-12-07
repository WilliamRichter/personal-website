# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Publishing on Vercel

Push the site changes to GitHub and import the repository in Vercel. The Vite
defaults use `npm run build` and publish the `dist` directory. The rewrite in
`vercel.json` lets direct links to posts load the React app.

Add `william.diedenrichter.com` in the Vercel project's Domains settings and
follow Vercel's DNS instructions for that domain. Vercel will provision HTTPS
after the DNS records are configured and verified.

## Writing a video post

Each post lives in `src/content/thoughts/<slug>/`; its folder name becomes its
URL. Create a `meta.js` with a title, date (`YYYY-MM-DD`), summary and optional
tags, and an `index.jsx` containing the post. For a video, put the file in the
post folder and import it in `index.jsx`. Run `npm run dev` to preview it, then
commit and push to the Vercel production branch to publish it. The site does
not have a browser-based post editor or video uploader.
Unpublished posts can be kept under `src/content/archived/`; they are not
included in the post registry.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
