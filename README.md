## STEPS Theatre Public Website

This repository contains the public marketing site for STEPS Theatre, built with the Next.js App Router, TypeScript, Tailwind CSS, and the Geist font family.

### Requirements
- Node.js 20.18 (matches Vercel's Node.js 20 runtime)
- npm (comes bundled with Node 20)

### Local development
```bash
npm install
npm run dev
```

### Quality checks
- `npm run lint`
- `npm run build`

### Deployment
The project is configured for Vercel. Pushes to the default branch can be connected to a Vercel project that runs `npm install` followed by `npm run build`. See the [Vercel Node.js runtime docs](https://vercel.com/docs/functions/serverless-functions/runtimes/node-js) for the latest platform defaults.
