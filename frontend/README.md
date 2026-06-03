# Enoia — Frontend

Built with **Vite + React + TypeScript**, styled with **Tailwind CSS v4**, and powered by **shadcn/ui** as the component engine.

All UI components come from [21st.dev/community/components](https://21st.dev/community/components).

---

## Stack

| Tool | Purpose |
|---|---|
| Vite + React + TypeScript | Project foundation |
| Tailwind CSS v4 | Utility-first styling |
| shadcn/ui | Component installer (base) |
| framer-motion | Animations (used by most 21st.dev components) |
| lucide-react | Icons |

---

## Available Component Categories on 21st.dev

| Category | Description |
|---|---|
| **Heros** | Landing page hero sections (47+ options) |
| **Features** | Feature grid / list sections |
| **Buttons** | Button variants (22+ options) |
| **Calls to Action** | CTA banners and sections |
| **Testimonials** | Review / social proof sections |
| **Pricing Sections** | Pricing tables |
| **Text Components** | Animated text, headings, gradients |
| **AI Chat Components** | Chat UI, prompt inputs, message feeds |
| **Shaders** | WebGL/shader background effects |
| **Featured / Popular / Newest** | Curated top picks |

---

## How to Add a Component

Every 21st.dev component installs via the shadcn CLI. Find a component on [21st.dev](https://21st.dev/community/components), copy its install URL, and run:

```bash
npx shadcn@latest add "https://21st.dev/r/<author>/<component-name>"
```

### Example

```bash
npx shadcn@latest add "https://21st.dev/r/serafimcloud/hero-section"
```

This copies the component source directly into `src/components/ui/` — you own the code, no black-box packages.

---

## Dev Server

```bash
yarn dev
```

## Build

```bash
yarn build
```
