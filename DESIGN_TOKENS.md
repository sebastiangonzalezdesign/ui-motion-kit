# Design Tokens

MUIK's token source is Sass-backed and emits runtime CSS custom properties from the
central light/dark theme map in `src/styles/abstracts/_tokens.scss`.

## Foundations

- Raw colors: `src/styles/abstracts/_colors.scss`
- Semantic tokens and theme map: `src/styles/abstracts/_tokens.scss`
- Typography: `src/styles/abstracts/_typography.scss`
- Spacing: `src/styles/abstracts/_spacing.scss`
- Motion: `src/styles/abstracts/_motion.scss`
- Z-index: `src/styles/abstracts/_z-index.scss`
- Shadows: `src/styles/abstracts/_shadows.scss`

## Theme tokens

Core runtime families include:

```css
--background-primary
--background-secondary
--background-tertiary
--surface-base
--surface-raised
--text-primary
--text-secondary
--text-tertiary
--border-light
--border-medium
--border-primary
--accent-primary
--accent-secondary
--feedback-success
--feedback-warning
--feedback-error
--feedback-info
--focus-ring
--shadow-card
--shadow-modal
--shadow-dropdown
```

Light values are emitted at `:root`. Dark values are selected through:

```html
<html data-theme="dark">
```

Compatibility aliases remain available for existing consumers, including `--primary`,
`--surface-primary`, `--color-text-secondary`, and the documented `--space-*` aliases.

## Typography

```css
--font-family-base
--font-family-code
--font-size-xs
--font-size-sm
--font-size-base
--font-size-md
--font-size-lg
--font-size-xl
--font-size-2xl
--font-size-3xl
--font-weight-normal
--font-weight-medium
--font-weight-semibold
--font-weight-bold
--line-height-tight
--line-height-snug
--line-height-normal
--line-height-relaxed
--line-height-loose
```

Semantic Sass typography classes are generated as `text-display-*`, `text-heading-*`,
`text-body-*`, `text-caption`, `text-overline` and `text-code`.

## Spacing

The primary runtime spacing scale uses `--spacing-*`:

```css
--spacing-0
--spacing-px
--spacing-1
--spacing-2
--spacing-4
--spacing-6
--spacing-8
--spacing-12
--spacing-16
--spacing-24
```

Semantic aliases include `--spacing-xs`, `--spacing-sm`, `--spacing-md`,
`--spacing-lg`, and `--spacing-xl`. Sass consumers also retain the existing
`$space-*` compatibility variables.

## Motion

Sass motion tokens are defined in `_motion.scss`, while legacy CSS transition aliases are
defined in `_tokens.scss`:

```scss
motion-duration('fast')   // 150ms
motion-duration('normal') // 300ms
motion-duration('slow')   // 500ms
```

Public CSS utilities include:

- `animate-fade-in`, `animate-fade-out`
- `animate-slide-in-*`
- `animate-scale-in`, `animate-bounce`
- `animate-pulse`, `animate-spin`
- `transition-all`, `transition-colors`, `transition-opacity`, `transition-transform`

Reduced-motion behavior is applied through Framer Motion's preference API and
`@media (prefers-reduced-motion: reduce)`. The global short-duration fallback remains as
a temporary compatibility layer; reviewed public utilities also have explicit static
reduced-motion states.

## Z-index

Global application layers are defined in `_z-index.scss` and should be consumed with:

```scss
z-index: z('modal');
```

Component-internal ordering values remain local when they do not represent global layers.
