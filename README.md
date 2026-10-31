# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Local development

The chat assistant runs through the Vercel serverless function in `api/chat.js`.

1. Add `GROQ_API_KEY=...` to `.env` (see `.env.example`).
2. Link the project once: `npx vercel link`.
3. Start the app with `npx vercel dev` so the `/api/chat` endpoint runs locally.

For frontend-only work, `npm run dev` still works, but the chat endpoint is unavailable.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
