# Installation

Motion UI Kit Free is currently distributed as a public source repository. It is not
published as an npm package.

## Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm `>=10`

## Run the repository

```bash
git clone https://github.com/sebastiangonzalezdesign/ui-motion-kit.git
cd ui-motion-kit
npm ci
npm run dev
```

Use `npm ci` for the reproducible lockfile install. Vite prints the local URL when the
server starts, normally `http://localhost:5173`.

## Production and Storybook

```bash
npm run build
npm run preview

npm run storybook
npm run build-storybook
```

## Reuse in another project

MUIK components currently rely on this repository's React, Framer Motion, Heroicons, Sass
and shared style organization. Copy only the component folders, related SCSS, and the
required token foundation, then update paths for your project.

The actual source locations are:

- `src/components/primitives/`
- `src/components/feedback/`
- `src/components/navigation/`
- `src/styles/`

For example, inside this repository:

```tsx
import { Button, Input } from './src/components/primitives';
import './src/styles/main.scss';
```

Do not run `npm install @motion-ui/kit`; that package is not provided by this repository.
