import type { ComponentPropsWithoutRef } from "react";
import "../layout/layout.css";

type ContainerProps =
  | (ComponentPropsWithoutRef<"div"> & { as?: "div" })
  | (ComponentPropsWithoutRef<"main"> & { as: "main" });

export function Container(props: ContainerProps) {
  const { as = "div", ...elementProps } = props;
  return as === "main"
    ? <main {...elementProps} />
    : <div {...elementProps} />;
}
