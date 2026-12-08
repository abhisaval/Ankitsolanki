# Ankit Solanki — Portfolio

Single-page interactive portfolio built for **Ankit Solanki** showcasing **Hospital Management Systems**, **Video Editing & Motion**, and **Website Development**.

## Tech Stack
- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4
- **Motion & Smooth Scroll:** `motion` (Framer Motion) + `lenis`
- **3D Interactive Hero:** `three` (WebGL particle wave with pointer parallax & `prefers-reduced-motion` support)
- **Icons:** `lucide-react`

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Running Tests & Build

```bash
# Unit tests for filtering, validation, and deep-link utilities
npx --yes tsx --test src/utils/portfolioLogic.test.ts

# Type check & production bundle
npm run lint
npm run build
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Keep default Vite build settings (`npm run build`, output directory `dist`).
4. Deploy.
