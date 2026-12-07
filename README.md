# KERN UX Tailwind Theme

A [Tailwind][tailwind] theme integrating the design tokens of the [KERN][kern] design system.

[kern]: https://www.kern-ux.de/
[tailwind]: https://tailwindcss.com/

## How It Works

This theme defines a Tailwind [theme variable][tailwind-theme] for KERN's design tokens. To avoid clashes with Tailwind's default theme variables, these are put into a `kern-` namespace. For instance, the KERN [spacing tokens (`--kern-metric-space-*`)][kern-spacings] are mapped as follows:

```css
--spacing-kern-small: var(--kern-metric-space-small);
--spacing-kern-default: var(--kern-metric-space-default);
--spacing-kern-large: var(--kern-metric-space-large);
…
```

This enables the use of KERN spacings in utility classes such as `p-kern-default` ([padding][tailwind-padding]) and `ms-kern-small` ([inline-start margin][tailwind-margin]), for example.

By default, this theme is fully additive, neither overriding nor removing any theme variables from Tailwind's default theme. However, opt-in overrides for selected default variables (e.g., breakpoints) are provided as separate CSS files; see below.

[tailwind-theme]: https://tailwindcss.com/docs/theme
[kern-colors]: https://www.kern-ux.de/design-system/foundations/farbe/
[kern-spacings]: https://www.kern-ux.de/design-system/foundations/groesse-und-abstaende
[kern-font-sizes]: https://www.kern-ux.de/design-system/foundations/typografie#typografieskala
[tailwind-margin]: https://tailwindcss.com/docs/margin#using-logical-properties
[tailwind-padding]: https://tailwindcss.com/docs/padding

## Usage

In your Tailwind CSS file, import Tailwind, KERN and this theme as in the following example:

```css
@layer theme, base, components, utilities;

/* Import Tailwind without Preflight to avoid clashes with KERN */
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/utilities.css" layer(utilities);

/* KERN */
@import "@kern-ux/native/dist/fonts/fira-sans.css" layer(base);
@import "@kern-ux/native/dist/kern.css" layer(base);

/* KERN Tailwind Theme */
@import "@digitalservicebund/kern-ux-tailwind-theme/dist/theme.css" layer(theme);
```

Make sure to **avoid importing Tailwind's [Preflight][preflight] styles** as they conflict with KERN's global styles. (This incompatibility might be [fixed in the future][kern-global-styles-issue].)

[preflight]: https://tailwindcss.com/docs/preflight
[kern-global-styles-issue]: https://gitlab.opencode.de/kern-ux/kern-ux-plain/-/work_items/245

### Default Theme Overrides

You may optionally add the following imports to override some of the theme variables from Tailwind's default theme:

```css
/* Set the values of default breakpoints to matching KERN tokens  */
@import "@digitalservicebund/kern-ux-tailwind-theme/dist/overrides/breakpoints.css" layer(theme);

/* Set the base --spacing to 1px, matching KERN's numeric spacings */
@import "@digitalservicebund/kern-ux-tailwind-theme/dist/overrides/spacing.css" layer(theme);
```
