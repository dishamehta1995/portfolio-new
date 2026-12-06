import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  children: ReactNode;
}

export function IconButton({
  children,
  className = "",
  label,
  title = label,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      aria-label={label}
      className={`ui-icon-button ${className}`.trim()}
      title={title}
      type={type}
    >
      {children}
    </button>
  );
}
