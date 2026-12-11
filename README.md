# Motion UI Kit — Free Edition

Motion UI Kit (MUIK) is a public React 19 demo and component source library built with
TypeScript, Vite, SCSS, Framer Motion and Storybook.

- [Live demo](https://motion.sebastiangonzalez.design/)
- [Source repository](https://github.com/sebastiangonzalezdesign/ui-motion-kit)
- [License](./LICENSE)

The repository includes the public Free application, its component examples, design-token
explorer, documentation and Storybook stories. It is a source project, not a currently
published npm package.

## Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm `>=10`

## Install and run

```bash
git clone https://github.com/sebastiangonzalezdesign/ui-motion-kit.git
cd ui-motion-kit
npm ci
npm run dev
```

Vite serves the application at `http://localhost:5173` by default.

```bash
# Production validation
npm run lint
npx tsc -b --pretty false
npm test -- --run
npm run build

# Storybook
npm run storybook
npm run build-storybook
```

## Component imports

Use the category barrels when working inside this repository:

```tsx
import { Button, Checkbox, Input, Select, Toggle } from './src/components/primitives';
import { Modal, ToastProvider } from './src/components/feedback';
import {
  Breadcrumb,
  CommandPalette,
  Drawer,
  TabContent,
  TabList,
  Tabs,
  TabTrigger,
} from './src/components/navigation';
```

`src/components/index.ts` also exports the complete public component surface. Public prop
types are exported from the category barrels.

This repository does not provide an `@motion-ui/kit` package. To reuse components in
another application, copy the required source, SCSS and shared token files and adjust the
import paths for that application.

## Public components

- Primitives: Button, Card, Checkbox, ColorSwatch, CopyButton, IconButton, Input,
  ProgressIndicator, SearchInput, Select, SmartButton, Spinner and Toggle
- Feedback: Modal and Toast
- Navigation: Breadcrumb, CommandPalette, Drawer and Tabs
- Layout: ScrollToTop

Compatibility paths for legacy Breadcrumb, Modal and SmartButton imports remain available.
See [COMPONENTS.md](./COMPONENTS.md) for current examples.

## Design system

The SCSS foundation includes:

- Raw color scales and semantic light/dark tokens
- Typography, spacing, radius, shadow, z-index and motion values
- Centralized theme mappings
- Reduced-motion support for routes, loading, overlays, controls and utility animations

The main application stylesheet entry is [src/styles/main.scss](./src/styles/main.scss).

## Accessibility and motion

The library implements native form controls, keyboard interaction, focus management,
dialog semantics and reduced-motion behavior across its maintained examples. This does
not constitute a claim of full WCAG conformance; consumers should test their own
composition, content and contrast requirements.

## Development notes

The Vite application demonstrates Free functionality. References to a separate Pro
edition represent product differentiation only; this repository does not contain or
build the private Pro implementation.

## Validation

The committed test suite covers component state, interactions, accessibility behavior,
compatibility exports, themes, z-index layering and reduced motion. Storybook also has a
production build.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). Please run the lint, TypeScript, test and build
commands above before submitting a change.
