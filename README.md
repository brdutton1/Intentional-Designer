# The Intentional Designer

Launch site for **The Intentional Designer™** — a leadership methodology
and brand for architects, designers, engineers, and firm owners in the
AEC community.

> design with purpose. lead with clarity. build what matters.

## Stack

- **Vite** + **React 18** (JSX)
- **React Router v6**
- **Tailwind CSS**
- **Google Fonts:** Cormorant Garamond (display) + Jost (body)
- **lucide-react** for icons

## Development

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into ./dist
npm run preview    # preview the production build
```

## Project structure

```
src/
  components/
    Nav.jsx           # Fixed top nav
    Footer.jsx        # Three-column footer
  pages/
    Homepage.jsx      # /
    Method.jsx        # /method
    InnerCircle.jsx   # /inner-circle
  App.jsx             # Routes
  main.jsx            # React root
  index.css           # Tailwind + fonts
```

## Brand tokens

All colors are exposed as Tailwind utilities through
`tailwind.config.js`:

| Token        | Hex       | Role                                    |
| ------------ | --------- | --------------------------------------- |
| `charcoal`   | `#2C2825` | Primary base, backgrounds, headlines    |
| `roseGold`   | `#C4956A` | Primary accent                          |
| `agedGold`   | `#B8963E` | Secondary accent                        |
| `linen`      | `#F5F0E8` | Light background (replaces white)       |
| `deepLinen`  | `#FAF7F2` | Alternate light background              |
| `terracotta` | `#A0522D` | Grounding earth note                    |
| `stone`      | `#6B6560` | Secondary text                          |

Font families: `font-display` (Cormorant Garamond),
`font-body` (Jost).

## Design rules

- No photos
- No gradients
- No rounded corners on buttons or cards
- No drop shadows
- No emoji in copy
- No em dashes in any visible text
- No animations in V1
- Linen replaces white on all light backgrounds
- Sharp edges only

## Deployment

Vercel (static): `vite build` output in `dist/`.
