"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Command } from "./types";

interface CommandBarContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  commands: Command[];
  /** Registers `commands` and returns an unregister function (call it on unmount). */
  registerCommands: (commands: Command[]) => () => void;
}

const CommandBarContext = createContext<CommandBarContextValue | undefined>(undefined);

export function CommandBarProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [commandGroups, setCommandGroups] = useState<Map<symbol, Command[]>>(new Map());

  const registerCommands = useCallback((commands: Command[]) => {
    const key = Symbol("command-group");
    setCommandGroups((prev) => new Map(prev).set(key, commands));
    return () => {
      setCommandGroups((prev) => {
        const next = new Map(prev);
        next.delete(key);
        return next;
      });
    };
  }, []);

  const commands = useMemo(() => Array.from(commandGroups.values()).flat(), [commandGroups]);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((value) => !value), []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isModifierCombo = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (isModifierCombo) {
        event.preventDefault();
        toggle();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [toggle]);

  const value = useMemo(
    () => ({ isOpen, open, close, toggle, commands, registerCommands }),
    [isOpen, open, close, toggle, commands, registerCommands]
  );

  return <CommandBarContext.Provider value={value}>{children}</CommandBarContext.Provider>;
}

export function useCommandBar(): CommandBarContextValue {
  const ctx = useContext(CommandBarContext);
  if (!ctx) {
    throw new Error("useCommandBar must be used within a CommandBarProvider");
  }
  return ctx;
}

/**
 * Registers `commands` for as long as the calling component is mounted.
 *
 * `commands` should be a `useMemo`-stabilized array (memoized on its real
 * dependencies, e.g. `[lang]` or `[]`) — this hook re-registers whenever
 * the array *reference* changes, so an unstable inline array literal would
 * re-register on every render.
 */
export function useRegisterCommands(commands: Command[]): void {
  const { registerCommands } = useCommandBar();
  useEffect(() => {
    return registerCommands(commands);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [registerCommands, commands]);
}
