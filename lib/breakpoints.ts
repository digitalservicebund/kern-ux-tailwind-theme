/**
 * Minimum widths for the breakpoints defined by KERN.
 *
 * These are hardcoded for the time being because KERN does not expose the
 * breakpoints as CSS variables at the moment.
 *
 * @see https://www.kern-ux.de/design-system/foundations/layout/#breakpoints
 */
export const kernBreakpoints = Object.freeze({
  sm: "576px",
  md: "768px",
  lg: "992px",
  xl: "1200px",
  xxl: "1600px",
});
