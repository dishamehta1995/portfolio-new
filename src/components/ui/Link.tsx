import type { AnchorHTMLAttributes } from "react";

export type LinkVariant = "inline" | "navigation" | "primary" | "text" | "unstyled";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: LinkVariant;
}

export function Link({
  className = "",
  variant = "text",
  ...props
}: LinkProps) {
  return (
    <a
      {...props}
      className={`ui-link ui-link--${variant} ${className}`.trim()}
    />
  );
}
