# Shop Monorepo

This repository is a monorepo for an online store project.

## Overview

- **Main online shop**: Located in [`apps/web`](./apps/web), built with [Next.js](https://nextjs.org/) using the App Router for navigation.
- **Monorepo structure**: Managed with [Turborepo](https://turborepo.com/), containing multiple apps and shared packages for scalable development.

## Project Structure

```
.
├── apps/
│   ├── web/         # Main online shop (Next.js, App Router)
│   └── docs/        # Documentation app (Next.js)
├── packages/
│   ├── eslint-config/      # Shared ESLint config
│   ├── prettier-config/    # Shared Prettier config
│   └── typescript-config/  # Shared TypeScript config
└── ...
```

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Turborepo](https://turborepo.com/)
- [ESLint](https://eslint.org/) & [Prettier](https://prettier.io/)

## Getting Started

Install dependencies (using your preferred package manager):

```sh
pnpm install
# or
npm install
# or
yarn install
```

### Develop

To start the main online shop locally:

```sh
cd apps/web
pnpm dev
# or
npm run dev
# or
yarn dev
```

### Build

To build all apps and packages:

```sh
pnpm build
# or
npm run build
# or
yarn build
```

## Additional Information

- **Environment variables**: See [`apps/web/env.example`](./apps/web/env.example) for required environment variables.
- **Code quality**: Shared ESLint and Prettier configs are provided in `packages/`.
- **Documentation**: The documentation app is in [`apps/docs`](./apps/docs).

## Catalog / Showcase Module

The catalog is available at the `/c` route and is implemented in the [`apps/web/components/Search`](./apps/web/components/Search) module.

### Structure

- **Main entry**: `Search.tsx` — orchestrates the catalog UI and logic.
- **Product list**: `Items/Items.tsx` — renders the list of products using a virtualized grid.
- **Subcomponents**: Modular structure for header, footer, filters, product cards, and layout, organized in subdirectories (e.g., `Items/Item`, `Layout/`, `Left/`, `Top/`).

### Product List Rendering (Virtual List)

The product list is rendered using [`VirtuosoGrid`](https://virtuoso.dev/virtuoso-grid/) from the [`react-virtuoso`](https://virtuoso.dev/) library, which provides efficient virtualization for large lists. This approach ensures smooth scrolling and performance even with thousands of products.

- **Data source**: Products are fetched via `useInfiniteHits` from `react-instantsearch`, supporting infinite scroll.
- **Grid layout**: The grid adapts to screen size and uses a custom `List` component based on Mantine's `SimpleGrid`.
- **Item rendering**: Each product is rendered with the `Item` component, receiving context for price calculation and navigation.
- **Infinite scroll**: The grid automatically loads more products as the user scrolls.
- **Scroll-to-top**: An affixed button allows users to quickly return to the top of the list.

### Key Files

- `Search.tsx` — main catalog logic
- `Items/Items.tsx` — virtualized product grid
- `Items/Item/Item.tsx` — product card
- `Items/Header/`, `Items/Footer/` — grid header and footer
- `Layout/`, `Left/`, `Top/` — layout and filter components

## License

This project is maintained by the development team.
