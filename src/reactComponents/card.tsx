import { twMerge } from "tailwind-merge";

const defaultClass =
  "w-fit rounded-2xl border border-white/10 bg-primary-700 p-4 text-white shadow-lg";

const Card = (
  props: React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLDivElement>,
    HTMLDivElement
  >
) => {
  const { children, className, ...restOfProps } = props;
  return (
    <div
      {...restOfProps}
      className={twMerge(defaultClass, className)}
    >
      {children}
    </div>
  );
};

export default Card;
