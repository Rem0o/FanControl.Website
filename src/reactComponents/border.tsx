import type { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

const defaultClass =
  "rounded-2xl border border-body-200 bg-white/70 p-6 text-left dark:border-body-700 dark:bg-body-900/70";

type BorderProps = ComponentPropsWithoutRef<"div"> & {
  as?: "div" | "article";
};

const Border = ({ as: Element = "div", className, ...props }: BorderProps) => {
  return <Element {...props} className={twMerge(defaultClass, className)} />;
};

export default Border;
