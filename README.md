# Pokédex — Vue Lynx

A Pokédex app built with **Vue** on top of **Lynx**, the cross-platform UI framework by ByteDance. Runs natively on Android and iOS via the Lynx Go app, and also in the browser as a web bundle.

<p align="center">
  <img src="src/assets/img1.jpeg" width="30%" alt="Pokédex list" />
  &nbsp;&nbsp;
  <img src="src/assets/img2.jpeg" width="30%" alt="Bulbasaur details" />
  &nbsp;&nbsp;
  <img src="src/assets/img3.jpeg" width="30%" alt="Pikachu details" />
</p>

---

## What is Lynx?

[Lynx](https://lynxjs.org) is an open-source cross-platform framework (by ByteDance) that lets you write UI once and ship it to **Android**, **iOS**, and **Web**. It uses a dual-thread architecture:

- **Main Thread** — handles rendering with native UI primitives (similar to how a browser's compositor thread works).
- **JS Thread** — runs your Vue/React logic in an isolated JS engine (PrimJS), communicating with the main thread asynchronously.

This separation keeps animations and touch responses smooth even when JavaScript is busy. Lynx uses its own CSS-like layout engine based on **Yoga** (the same one used by React Native) and its own component model with primitives like `<view>`, `<text>`, `<image>`, and `<scroll-view>`.

---

## Tech Stack

| Layer | Choice |
|---|---|
| **Framework** | [Vue 3](https://vuejs.org) (Composition API, `<script setup>`) |
| **Lynx adapter** | [vue-lynx](https://github.com/lynx-family/lynx-stack) 0.3.x |
| **Build tool** | [@lynx-js/rspeedy](https://lynxjs.org/rspeedy) (Rsbuild-based bundler for Lynx) |
| **Language** | TypeScript |
| **Data** | [PokéAPI](https://pokeapi.co) (REST, free, no auth) |
| **HTTP** | Native `fetch` via Lynx runtime (no external lib) |

---

## Patterns & Architecture

```
src/
└── features/
    └── pokedex/
        ├── components/      # Presentational components (Pokedex, PokemonCard, PokemonModal)
        ├── composables/     # Logic encapsulated in composables (usePokemonList, usePokemon)
        ├── lib/             # Pure utilities (pokemonApi, pokemonTypes)
        └── types/           # TypeScript types for PokéAPI responses
```

- **Feature-based folder structure** — each feature is self-contained with its own components, composables, and types.
- **Composables for state** — `usePokemonList` handles pagination and search; `usePokemon` handles detail fetching. No external state manager needed.
- **Lynx-aware HTTP** — the Lynx AMD runtime injects `fetch` differently on native vs. web worker. The app detects the right binding via `globalThis.fetch` (web) with fallback to the runtime-injected `fetch` (native).
- **Lynx scroll pattern** — `<scroll-view :scroll-y="true">` inside a flex column with the parent set to `overflow: hidden` so Yoga clamps the height and enables native scrolling.

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm / pnpm / yarn
- [Lynx Go](https://lynxjs.org/guide/start/integrate-with-explorer-app) app installed on your phone (similar to Expo Go)

### Install & run

```bash
cd vue-lynx-pokedex
npm install
npm run dev
```

A QR code will appear in the terminal. Scan it with the **Lynx Go** app on your phone to launch the app instantly — no build step, no cable needed.

The dev server also serves a **web preview** at the local URL printed in the terminal.

### Build for production

```bash
npm run build
```

Outputs two bundles in `dist/`:

| File | Target |
|---|---|
| `main.lynx.bundle` | Native (Android / iOS via Lynx runtime) |
| `main.web.bundle` | Web (browser via Lynx web runtime) |

---

## Development

Edit any file under `src/` — the dev server hot-reloads both bundles automatically and the Lynx Go app refreshes over the network.

The main entry point is `src/index.ts`. The root component is `src/App.vue`.
