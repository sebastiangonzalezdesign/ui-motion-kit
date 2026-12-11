# Component Reference

Motion UI Kit Free is a source repository. Examples below use the repository's public
barrels; adjust relative paths when copying components into another project.

## Primitives

```tsx
import {
  Button,
  Card,
  Checkbox,
  IconButton,
  Input,
  ProgressIndicator,
  Select,
  Spinner,
  Toggle,
} from './src/components/primitives';
```

### Button

Native button attributes and ARIA attributes are forwarded. Refs are supported.

```tsx
<Button variant="primary" size="md" aria-label="Save changes" onClick={save}>
  Save
</Button>
```

Variants: `primary`, `outline`, `ghost`, `danger`.

### Checkbox

Supports controlled `checked` and uncontrolled `defaultChecked`, native change events,
`indeterminate`, description/error associations, disabled state and forwarded refs.

```tsx
<Checkbox
  label="Accept terms"
  description="Required to continue"
  defaultChecked
  onChange={(event) => setAccepted(event.target.checked)}
/>
```

### Toggle

Uses switch semantics and supports controlled `checked`, uncontrolled `defaultChecked`,
`initialState` compatibility, `onChange(state)`, and legacy `onToggle(state)`.

```tsx
<Toggle label="Notifications" checked={enabled} onChange={setEnabled} />
```

### Input

Supports native input attributes, controlled/uncontrolled values, fixed/floating labels,
validation messages, loading, clearable inputs and password visibility.

```tsx
<Input
  label="Email"
  type="email"
  required
  error="Enter a valid email"
  value={email}
  onChange={(event) => setEmail(event.target.value)}
/>
```

### Select

Supports native options, controlled `value`, uncontrolled `defaultValue`, fixed/floating
labels, required/disabled state, and associated helper/error messages.

```tsx
<Select
  label="Plan"
  value={plan}
  onChange={(event) => setPlan(event.target.value)}
  options={[
    { value: 'free', label: 'Free' },
    { value: 'pro', label: 'Pro' },
  ]}
/>
```

### Other primitives

- `Card`: title, subtitle, badge, image, rating, actions, loading and `default/highlight/icon`
  variants.
- `IconButton`: icon component, `sm/md/lg`, `default/ghost/outline`, disabled state and
  `aria-label`.
- `Spinner`: `sm/md/lg`.
- `ProgressIndicator`: linear, circular and stepped progress with clamped values.
- `SearchInput` and `CopyButton`.
- `SmartButton`, `PrimaryActionButton`, `NavigationButton` and `ConfirmationFlow`.

## Feedback

```tsx
import { Modal, ToastProvider, useToast } from './src/components/feedback';
```

### Modal

Controlled through `isOpen`. Supports `aria-label`, `aria-labelledby`,
`aria-describedby`, `closeOnEscape`, `closeOnBackdropClick`, focus containment and focus
restoration.

```tsx
<Modal
  isOpen={open}
  onClose={() => setOpen(false)}
  aria-label="Confirm action"
>
  <p>Continue?</p>
</Modal>
```

Wrap the application in `ToastProvider` to use `useToast()`.

## Navigation

```tsx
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

### Tabs

```tsx
<Tabs defaultValue="overview" variant="underline">
  <TabList aria-label="Product information">
    <TabTrigger value="overview">Overview</TabTrigger>
    <TabTrigger value="details">Details</TabTrigger>
  </TabList>
  <TabContent value="overview">Overview content</TabContent>
  <TabContent value="details">Details content</TabContent>
</Tabs>
```

### Drawer and CommandPalette

Both support controlled open state and `onClose`. Drawer also supports direction, size,
backdrop/Escape configuration and gestures. CommandPalette supports `defaultOpen`,
`onOpen`, commands, filtering and keyboard navigation.

### Breadcrumb

Without `items`, Breadcrumb derives items from the current route. Custom items accept
`path` or legacy `href`; `path` takes precedence when both are supplied.

```tsx
<Breadcrumb
  items={[
    { label: 'Home', path: '/' },
    { label: 'Components', path: '/docs/components' },
    { label: 'Button', current: true },
  ]}
/>
```

For exact TypeScript contracts, inspect the exported `*Props` types from each category
barrel.
