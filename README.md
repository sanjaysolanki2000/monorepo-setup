# Monorepo

## About this monorepo

This repository contains multiple applications and shared packages managed in one workspace with [pnpm](https://pnpm.io/) and [Turborepo](https://turbo.build/repo).

Current workspace packages:

- `apps/api` — Express and TypeScript API.
- `apps/web` — React and Vite frontend.
- `packages/utils` — Shared TypeScript utilities used by the applications.

The workspace configuration is defined in `pnpm-workspace.yaml`. Turborepo runs scripts across packages and builds package dependencies in the correct order.

## Setup

### Prerequisites

- Node.js 18 or newer
- pnpm 12.28.0 (the repository version)

Check your installed versions:

```bash
node --version
pnpm --version
```

### Install dependencies

From the repository root, run:

```bash
pnpm install
```

If pnpm reports that its native binary was skipped on macOS, allow pnpm's install script and rebuild it:

```bash
npm config set allow-scripts=pnpm --location=user
npm rebuild -g pnpm
```

## Build and basic commands

Run these commands from the repository root unless stated otherwise:

```bash
# Build every package and application
pnpm build

# Start development scripts for all packages
pnpm dev

# Run TypeScript checks where configured
pnpm check-types
```

Run an individual workspace command with a filter:

```bash
# Start the API in watch mode
pnpm --filter api dev

# Build and start the API
pnpm --filter api start

# Start the React frontend
pnpm --filter web dev

# Build the shared utilities package
pnpm --filter utils build
```

The API listens on port `5000` by default. Vite prints the frontend URL in the terminal when `pnpm --filter web dev` starts.

