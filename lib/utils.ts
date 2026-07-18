/**
 * Joins conditional class names, skipping falsy values.
 * A minimal stand-in for `clsx`/`classnames` so the project has one less
 * dependency to track.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
