import { useId } from "react";
import { twMerge } from "tailwind-merge";

const defaultClassName =
  "w-full border-b border-white/60 bg-transparent pb-1 text-sm font-normal text-white focus:border-accent focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&>option]:bg-body-800 [&>option]:text-body-100 [&>option]:py-2 [&>option]:px-3";

interface Props {
  labelClassName?: string;
  label: string;
}

export default function (
  props: React.DetailedHTMLProps<
    React.SelectHTMLAttributes<HTMLSelectElement>,
    HTMLSelectElement
  > &
    Props
) {
  const {
    className,
    label,
    labelClassName,
    id,
    ...restOfProps
  } = props;
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <>
      {label && (
        <label
          htmlFor={selectId}
          className={twMerge("mb-0 block text-xs font-normal text-white/75", labelClassName)}
        >
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={twMerge(defaultClassName, className)}
        {...restOfProps}
      ></select>
    </>
  );
}
