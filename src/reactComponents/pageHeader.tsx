import type { JSX } from "react";

export function PageHeader({
  children: text
}: {
  children: string;
}): JSX.Element {
  return (
    <h1 className="text-4xl font-bold tracking-tight text-body-900 dark:text-white sm:text-5xl">
      {text}
    </h1>
  );
}
