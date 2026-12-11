# Quick Start

## 1. Clone and install

```bash
git clone https://github.com/sebastiangonzalezdesign/ui-motion-kit.git
cd ui-motion-kit
npm ci
```

## 2. Run the demo

```bash
npm run dev
```

## 3. Run Storybook

```bash
npm run storybook
```

## 4. Use the public barrels

```tsx
import { Button, Checkbox, Input, Select } from './src/components/primitives';
import { Modal } from './src/components/feedback';
import { Drawer, Tabs, TabList, TabTrigger, TabContent } from './src/components/navigation';
```

## 5. Validate a change

```bash
npm run lint
npx tsc -b --pretty false
npm test -- --run
npm run build
```

See [COMPONENTS.md](./COMPONENTS.md), [DESIGN_TOKENS.md](./DESIGN_TOKENS.md), and
[INSTALLATION.md](./INSTALLATION.md) for more detail.
