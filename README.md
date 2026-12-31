# AlphaSync 360 Solutions — Official Website

The official website application for AlphaSync 360 Solutions, built with Next.js, React, TypeScript, and Tailwind CSS.

## Technology Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint

## Website Sections

- Home
- About
- Services
- Industries
- Contact

## Project Structure

```text
alphasync/
├── public/                 # Images, icons, and static assets
├── src/
│   ├── app/                # Next.js application routes
│   ├── components/         # Reusable UI components
│   ├── data/               # Company and website content
│   └── lib/                # Shared configuration and utilities
├── AGENTS.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Install dependencies

```bash
npm ci
```

### Start development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Run ESLint

```bash
npm run lint
```

### Create production build

```bash
npm run build
```

### Start production server

```bash
npm run start
```

## Development Guidelines

- Keep components modular and reusable.
- Store shared website content in `src/data/`.
- Keep sensitive credentials and environment variables out of Git.
- Verify lint and production builds before merging changes into `main`.
- Preserve existing AlphaSync branding and approved company information.

## Deployment

The application is intended for deployment through AlphaSync's authorized hosting administrator. Hosting configuration and production deployment should be coordinated with the administrator before launch.

## Repository

[AlphaSync Website — GitHub](https://github.com/wasif-virtue/alphasync)
