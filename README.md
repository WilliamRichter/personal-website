# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Publishing on Vercel

Push the site changes to GitHub and import the repository in Vercel. The Vite
defaults use `npm run build` and publish the `dist` directory. The rewrite in
`vercel.json` lets direct links to Thoughts posts load the React app.

Add `william.diedenrichter.com` in the Vercel project's Domains settings and
follow Vercel's DNS instructions for that domain. Vercel will provision HTTPS
after the DNS records are configured and verified.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
