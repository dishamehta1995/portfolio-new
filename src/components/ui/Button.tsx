import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "solid" | "quiet";
export type ButtonSize = "small" | "medium";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  className = "",
  size = "medium",
  type = "button",
  variant = "solid",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={`ui-button ui-button--${variant} ui-button--${size} ${className}`.trim()}
      type={type}
    />
  );
}
