# Evans & Walker

**Petroleum Engineering & Energy Consulting Platform**

Evans & Walker is a modern web application for petroleum engineering, reserves estimation, and economic evaluation in the global energy sector. Built with React, Vite, TypeScript, and Express, it delivers technical clarity, robust data handling, and a design inspired by Swiss Style and modern corporate minimalism.

## Features

- **Split-Screen Hero & Modular Layout**: Clean, grid-based UI with a split hero section and modular content blocks.
- **Sticky Sidebar Navigation**: Desktop navigation mimics technical reports for clarity and ease.
- **Services**: Property appraisals, reserves estimation, reservoir studies, litigation support, and more.
- **Industries Served**: Oil & gas operators, financial institutions, law firms, mineral & royalty owners.
- **Contact & About**: Direct contact form, company history, and mission.
- **Responsive & Accessible**: Mobile-friendly, keyboard accessible, and fast.

## Tech Stack

- **Frontend**: React 19, Vite, TypeScript, Tailwind CSS, Radix UI, Framer Motion, Wouter
- **Backend**: Express (Node.js)
- **Build Tools**: Vite, esbuild, pnpm
- **Other**: Zod, React Hook Form, Lucide Icons, Embla Carousel, Recharts

## Getting Started

### Prerequisites
- Node.js (18+ recommended)
- pnpm (see [pnpm.io](https://pnpm.io/))

### Installation
```sh
pnpm install
```

### Development
```sh
pnpm dev
```
- Frontend: http://localhost:3000

### Build
```sh
pnpm build
```
- Output: `dist/` (client and server bundles)

### Production
```sh
pnpm start
```
- Server runs on http://localhost:3000

## Project Structure

- `client/` — React app (UI, pages, components)
- `server/` — Express server (serves static files, handles routing)
- `shared/` — Shared TypeScript code/constants
- `patches/` — Dependency patches

## Design Philosophy

- **Swiss Style + Modern Minimalism**: Grid layouts, technical lines, monospaced data, and subtle topographic motifs.
- **Color Palette**: Deep navy, slate grey, white, and metallic gold/bronze accents.
- **Typography**: Space Grotesk, Inter, JetBrains Mono.

See [ideas.md](ideas.md) for detailed design principles.

## License

MIT
