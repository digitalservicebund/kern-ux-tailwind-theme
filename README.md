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

By default, this theme is purely additive, keeping the variables from Tailwind's [default theme][tailwind-default-theme] as-is. As an alternative, a separate `override` version of the theme is provided as well (see [*Overriding the Default Theme*](#overriding-the-default-theme) below).

[tailwind-theme]: https://tailwindcss.com/docs/theme
[kern-colors]: https://www.kern-ux.de/design-system/foundations/farbe/
[kern-spacings]: https://www.kern-ux.de/design-system/foundations/groesse-und-abstaende
[kern-font-sizes]: https://www.kern-ux.de/design-system/foundations/typografie#typografieskala
[tailwind-margin]: https://tailwindcss.com/docs/margin#using-logical-properties
[tailwind-padding]: https://tailwindcss.com/docs/padding
[tailwind-default-theme]: https://tailwindcss.com/docs/theme#default-theme-variable-reference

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

**Avoid importing Tailwind's [Preflight][preflight] styles** as they conflict with KERN's global styles. (This incompatibility might be [fixed in the future][kern-global-styles-issue].)

[preflight]: https://tailwindcss.com/docs/preflight
[kern-global-styles-issue]: https://gitlab.opencode.de/kern-ux/kern-ux-plain/-/work_items/245

### Overriding the Default Theme

In KERN-only projects, you might want to prevent the use of tokens from Tailwind's [default theme] in the areas covered by KERN (such as colors and spacings) while keeping the default variables in all others (such as `tab-size` values). In this case, import the `override` variant of the theme (`theme.override.css`) instead:

```css
/* Removes default theme colors, spacings, etc. */
import "@digitalservice/kern-ux-tailwind-theme/dist/theme.override.css";
```

This will make the default theme variables in the following namespaces unavailable:

- `--border-width-*`
- `--breakpoint-*`
- `--color-*`
- `--font-*`
- `--leading-*`
- `--shadow-*`
- `--spacing-*`
- `--text-*`

### Dropping the Default Theme Completely

Alternatively, if you don't want any of the Tailwind default theme variables at all, simply leave out the import of `tailwindcss/theme.css` completely and use this theme exclusively. Note that there are some

You may optionally add the following imports to override some of the theme variables from Tailwind's default theme:

```css
/* Set the values of default breakpoints to matching KERN tokens  */
@import "@digitalservicebund/kern-ux-tailwind-theme/dist/overrides/breakpoints.css" layer(theme);

/* Set the base --spacing to 1px, matching KERN's numeric spacings */
@import "@digitalservicebund/kern-ux-tailwind-theme/dist/overrides/spacing.css" layer(theme);
```
