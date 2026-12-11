# Architecture

Motion UI Kit Free is a Vite application plus a public component source tree. The demo
application and component library intentionally share one repository.

## Source layout

```text
src/
├── components/       Public component source
│   ├── primitives/   Form controls, buttons, cards and loading components
│   ├── feedback/     Modal and Toast
│   ├── navigation/   Breadcrumb, Command Palette, Drawer, Navbar and Tabs
│   ├── layout/       Layout helpers
│   └── index.ts      Root component exports
├── app/              Demo-site pages and application-specific components
├── styles/           Sass tokens, themes, reset, layout and utilities
├── stories/          Storybook introduction stories
├── utils/            Motion and Experience System utilities
└── __tests__/        Vitest and React Testing Library regressions
```

## Public component source

The category barrels are the preferred import surface:

```tsx
import { Button, Input, Select } from './src/components/primitives';
import { Modal, ToastProvider } from './src/components/feedback';
import { Drawer, Tabs } from './src/components/navigation';
```

`src/components/index.ts` re-exports all category barrels. Existing prop types are exported
from the primitive/category barrels.

Compatibility paths are retained for older Breadcrumb, SmartButton and Modal imports. They
forward to one canonical implementation rather than maintaining a second implementation.

## Tokens and themes

The Sass foundation is rooted at `src/styles/abstracts/`.

- `_colors.scss`: raw color scales
- `_tokens.scss`: semantic light/dark theme map and CSS custom properties
- `_typography.scss`: semantic typography classes
- `_motion.scss`: Sass motion durations, easing and mixins
- `_z-index.scss`: canonical global layering source
- `_spacing.scss`: spacing scales and compatibility aliases

`src/styles/main.scss` is the application entry point. The theme source is selected through
the `data-theme` attribute on the document element.

## Motion

Framer Motion behavior remains local to components unless a shared policy has clear
cross-component value. The current shared reduced-motion preference policy is in
`src/utils/motion.ts`; it also supplies route variants.

Reduced motion is implemented separately for:

- Routes
- Loading and progress
- Overlay/state transitions
- Interaction feedback
- Home and showcase content

The global CSS `0.01ms` fallback remains temporarily for legacy transitions that do not
yet have an explicit targeted policy. Public animation utilities now have direct
reduced-motion rules.

## Demo application

`src/app/` demonstrates routes, docs, token inspection, component examples and
Free/Pro product differentiation. It is application-specific and is not presented as an
npm package.

## Validation

The repository validates through:

```bash
npm run lint
npx tsc -b --pretty false
npm test -- --run
npm run build
npm run build-storybook
```

The project uses focused React Testing Library coverage for component interactions and
motion behavior. Browser validation supplements, but does not replace, automated tests.
