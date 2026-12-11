import type { HTMLAttributes, ReactNode } from "react";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
}

export function Badge({ children, className = "", ...props }: BadgeProps) {
  return (
    <span {...props} className={`ui-badge ${className}`.trim()}>
      {children}
    </span>
  );
}
