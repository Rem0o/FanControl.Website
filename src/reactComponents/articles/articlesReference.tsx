import { TrackedExternalLink } from "../links";
import { twMerge } from "tailwind-merge";

export const ArticleReference = (
  name: string,
  imgSrc: string,
  href: string,
  className?: string
) => {
  return (
    <TrackedExternalLink
      key={href}
      href={href}
      className="flex h-20 w-40 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-4 transition-colors hover:border-primary-400"
    >
      <img
        className={twMerge("h-auto w-auto max-h-10 max-w-full object-contain", className)}
        src={imgSrc}
        alt={name}
      ></img>
    </TrackedExternalLink>
  );
};
