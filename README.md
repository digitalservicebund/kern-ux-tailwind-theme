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

The theme variables are derived directly from the KERN CSS variables in `kern.css` by the theme's build process, so they are guaranteed to be up-to-date with the KERN version that that theme was built against.

By default, this theme is purely additive, keeping the variables from Tailwind's [default theme][tailwind-default-theme] as-is. As an alternative, a separate `override` version of the theme is provided as well (see [_Overriding the Default Theme_](#overriding-the-default-theme) below).

[tailwind-theme]: https://tailwindcss.com/docs/theme
[kern-spacings]: https://www.kern-ux.de/design-system/foundations/groesse-und-abstaende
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

In KERN-only projects, you might want to prevent the use of tokens from Tailwind's [default theme][tailwind-default-theme] in the areas covered by KERN (such as colors and spacings) while keeping the default variables in all others (such as `tab-size` values). In this case, import the `override` variant of the theme (`theme.override.css`) instead:

```css
/* Removes default theme colors, spacings, etc. */
@import "@digitalservicebund/kern-ux-tailwind-theme/dist/theme.override.css" layer(theme);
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

Alternatively, if you don't want any of the Tailwind default theme variables at all, simply leave out the import of `tailwindcss/theme.css` completely and use this theme exclusively. Note that utility classes for which this theme does not define the expected variables (e.g., [blur][tailwind-blur]) become unavailble with this approach, unless you define the needed additional variables yourself in your CSS file.

[tailwind-blur]: https://tailwindcss.com/docs/filter-blur

## Theme Reference

This section walks through the variables defined by this theme and how they relate to the upstream KERN tokens.

### Colors

This theme exposes all of KERN's color tokens (`--kern-color-*`), including [generic][kern-color-generic], [semantic][kern-color-semantic] and [contextual][kern-color-contextual] ones.

| Example Class                                            | CSS                                                                           |
| -------------------------------------------------------- | ----------------------------------------------------------------------------- |
| <code>bg-<b>kern-darkblue-500</b></code>                 | <code>background-color: var(<b>--kern-color-darkblue-500</b>);</code>         |
| <code>text-<b>kern-action-default</b></code>             | <code>color: var(<b>--kern-color-action-default</b>);</code>                  |
| <code>border-<b>kern-layout-border-contextual</b></code> | <code>border-color: var(<b>--kern-color-layout-border-contextual</b>);</code> |

[kern-color-generic]: https://www.kern-ux.de/design-system/foundations/farbe/generisch
[kern-color-semantic]: https://www.kern-ux.de/design-system/foundations/farbe/semantisch
[kern-color-contextual]: https://www.kern-ux.de/design-system/foundations/farbe/kontextuell

### Spacings & Dimensions

All of the KERN [space and dimension tokens][kern-space] (`--kern-metric-space-*`, `--kern-metric-dimension-*`) are mapped to Tailwind `--spacing-*` variables, making it possible to use them for paddings, margins, max widths, and so on.

| Example Class                                 | CSS                                                               |
| --------------------------------------------- | ----------------------------------------------------------------- |
| <code>p-<b>kern-space-small</b></code>        | <code>padding: var(<b>--kern-metric-space-small</b>);</code>      |
| <code>w-<b>kern-dimension-2x-large</b></code> | <code>width: var(<b>--kern-metric-dimension-2x-large</b>);</code> |

[kern-space]: https://www.kern-ux.de/design-system/foundations/groesse-und-abstaende

The following additional (undocumented) size tokens are also exposed:

| KERN Token                                                                             | Theme Variable                                                                           | Example                                     |
| -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------- |
| `--kern-metric-screen-size`                                                            | `--spacing-kern-screen-size`                                                             | `w-kern-screen-size`                        |
| `--kern-typography-reading-width`                                                      | `--spacing-kern-reading-width`                                                           | `max-w-kern-reading-width`                  |
| `--kern-0` … `--kern-1920` (numeric pixel scale)                                       | `--spacing-kern-0` … `--spacing-kern-1920`                                               | `gap-kern-24`                               |
| `--kern-metric-baseline-*-padding-top`, <br> `--kern-metric-baseline-*-padding-bottom` | `--spacing-kern-baseline-*-padding-top`, <br> `--spacing-kern-baseline-*-padding-bottom` | `pt-kern-baseline-body-default-padding-top` |

#### Space Token Shorthands

For convenience, the `--kern-metric-space-*` tokens are also mapped to spacing variables without `-space-`:

| Example Class                     | CSS                                                             |
| --------------------------------- | --------------------------------------------------------------- |
| <code>p-<b>kern-small</b></code>  | <code>padding: var(<b>--kern-metric-space-small</b>);</code>    |
| <code>mt-<b>kern-large</b></code> | <code>margin-top: var(<b>--kern-metric-space-large</b>);</code> |

### Breakpoints

The theme enables you to use [KERN breakpoints][kern-breakpoint] for [responsive variants][tailwind-responsive] of utility classes.

| Example Class                                          | CSS                                                                                        |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| <code><b>kern-md:</b>w-kern-dimension-large</code>     | <code>@media (<b>width >= 768px</b>) { width: var(--kern-metric-dimension-large); }</code> |
| <code><b>max-kern-lg:</b>w-kern-dimension-small</code> | <code>@media (<b>width < 992px</b>) { width: var(--kern-metric-dimension-small); }</code>  |

[kern-breakpoint]: https://www.kern-ux.de/design-system/foundations/layout#breakpoints
[tailwind-responsive]: https://tailwindcss.com/docs/responsive-design

### Border Width & Radiuses

KERN's [border tokens][kern-border] (`--kern-metric-border-width-*`, `--kern-metric-border-radius-*`) are mapped to `--border-width-*` and `--radius-*` theme variables, respectively.

| Example Class                          | CSS                                                                        |
| -------------------------------------- | -------------------------------------------------------------------------- |
| <code>border-<b>kern-light</b></code>  | <code>border-width: var(<b>--kern-metric-border-width-light</b>);</code>   |
| <code>rounded-<b>kern-small</b></code> | <code>border-radius: var(<b>--kern-metric-border-radius-small</b>);</code> |

[kern-border]: https://www.kern-ux.de/design-system/foundations/groesse-und-abstaende#border-token

### Typography

This theme defines variables for most typography-related KERN tokens.

> [!note]
> Whenever possible, prefer [KERN's text components][kern-text] over text styling with Tailwind utility classes. The components guarantee consistent combinations of font family, size, line height, etc. in line with KERN's design system rules, and also adapt to the surrounding context (e.g., a `.kern-title` might have special styles applied to it when appearing in a `.kern-card__header`.)

[kern-text]: https://www.kern-ux.de/komponenten/text/

#### Font Family

KERN defines [semantic font family tokens][kern-font-family] like the `--kern-typography-font-family-default` token, as well as concrete tokens for its [chosen (Fira-family) brand fonts][kern-brand-font]. This theme exposes both.

| Example Class                           | CSS                                                                            |
| --------------------------------------- | ------------------------------------------------------------------------------ |
| <code>font-<b>kern-default</b></code>   | <code>font-family: var(<b>--kern-typography-font-family-default</b>);</code>   |
| <code>font-<b>kern-fira-sans</b></code> | <code>font-family: var(<b>--kern-typography-font-family-fira-sans</b>);</code> |
| <code>font-<b>kern-fira-mono</b></code> | <code>font-family: var(<b>--kern-typography-font-family-fira-mono</b>);</code> |

[kern-font-family]: https://www.kern-ux.de/design-system/foundations/typografie#schriftfamilie
[kern-brand-font]: https://www.kern-ux.de/design-system/branding/typografie

#### Font Size

This theme exposes KERN's font size tokens, both the [typography scale][kern-typography-scale] (`--kern-font-size-*`) and [semantic font sizes][kern-semantic-font-size] (`--kern-typography-font-size-*`). For the latter, the theme automatically applies the corresponding KERN-defined line height (see below), where KERN defines one (all semantic font sizes except `small-static`).

| Example Class                                   | CSS                                                                                                                                                                            |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| <code>text-<b>kern-40</b></code>                | <code>font-size: var(<b>--kern-font-size-40</b>);</code>                                                                                                                       |
| <code>text-<b>kern-2x-large-adaptive</b></code> | <code>font-size: var(<b>--kern-typography-font-size-2x-large-adaptive</b>);</code> <br> <code>line-height: var(<b>--kern-typography-line-height-2x-large-adaptive</b>);</code> |

[kern-typography-scale]: https://www.kern-ux.de/design-system/foundations/typografie#typografieskala
[kern-semantic-font-size]: https://www.kern-ux.de/design-system/foundations/typografie#schriftgr%C3%B6%C3%9Fen

#### Font Weight

KERN's [font weight tokens][kern-font-weight] are also available, including the semantic ones for specific text components (`heading-default`, `body-strong`, `label-subtle`, etc.).

| Example Class                             | CSS                                                                              |
| ----------------------------------------- | -------------------------------------------------------------------------------- |
| <code>font-<b>kern-regular</b></code>     | <code>font-weight: var(<b>--kern-typography-font-weight-regular</b>);</code>     |
| <code>font-<b>kern-medium</b></code>      | <code>font-weight: var(<b>--kern-typography-font-weight-medium</b>);</code>      |
| <code>font-<b>kern-semi-bold</b></code>   | <code>font-weight: var(<b>--kern-typography-font-weight-semi-bold</b>);</code>   |
| <code>font-<b>kern-body-strong</b></code> | <code>font-weight: var(<b>--kern-typography-font-weight-body-strong</b>);</code> |

[kern-font-weight]: https://www.kern-ux.de/design-system/foundations/typografie#schriftschnitte

#### Line Height

To allow use of the KERN [line height tokens][kern-line-height] independently from the semantic font sizes (see above), the theme also defines variables for use with the Tailwind `leading-*` utility:

| Example Class                                   | CSS                                                                                 |
| ----------------------------------------------- | ----------------------------------------------------------------------------------- |
| <code>leading-<b>kern-large-adaptive</b></code> | <code>line-height: var(<b>--kern-typography-line-height-large-adaptive</b>);</code> |
| <code>leading-<b>kern-medium-static</b></code>  | <code>line-height: var(<b>--kern-typography-line-height-medium-static</b>);</code>  |

[kern-line-height]: https://www.kern-ux.de/design-system/foundations/typografie#zeilenabst%C3%A4nde

### Shadows

KERN defines an (undocumented) set of `box-shadow` variants ("shadow elevations"). These are exposed for use with the Tailwind `shadow-*` utility.

| Example Class                                     | CSS                                                                   |
| ------------------------------------------------- | --------------------------------------------------------------------- |
| <code>shadow-<b>kern-elevation-low</b></code>     | <code>box-shadow: var(<b>--kern-shadow-elevation-low</b>);</code>     |
| <code>shadow-<b>kern-elevation-default</b></code> | <code>box-shadow: var(<b>--kern-shadow-elevation-default</b>);</code> |
| <code>shadow-<b>kern-elevation-high</b></code>    | <code>box-shadow: var(<b>--kern-shadow-elevation-high</b>);</code>    |

## Contributing

See [`CONTRIBUTING.md`](./CONTRIBUTING.md).

## License

This is an open-source project distributed under the terms of the MIT License. See the [LICENSE](./LICENSE) file for details.
