import type { ComponentType, SVGProps } from "react";

/**
 * One action the command bar can run. Any component in the app can
 * contribute commands via `useRegisterCommands` (see CommandBarContext.tsx)
 * without the command bar itself needing to know about it in advance —
 * this is the seed of BuildFlow's "Unified Command System": the same
 * action (e.g. switching language) can be triggered by clicking a menu
 * *or* by searching for it here, both calling the same `run()`.
 */
export interface Command {
  id: string;
  label: string;
  /** Short category shown next to the item, e.g. "Language", "Navigate". */
  group?: string;
  /** Extra search terms that don't appear in the label itself. */
  keywords?: string[];
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  run: () => void;
}
