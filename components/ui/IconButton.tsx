import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** "send" renders the filled navy/gold send button; "default" the plain outlined circle. */
  variant?: "default" | "send";
}

export function IconButton({ variant = "default", className, children, ...rest }: IconButtonProps) {
  return (
    <button
      type="button"
      className={cn(variant === "send" ? "composer__send" : "icon-btn", className)}
      {...rest}
    >
      {children}
    </button>
  );
}
