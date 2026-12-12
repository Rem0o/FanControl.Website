import Border from "./border";
import { Icon } from "./icon";
import type { SvgIcon } from "../common/icons";
import { useCursorGlow } from "../common/hooks";
import { twMerge } from "tailwind-merge";

interface IconButtonProps {
  className: string;
  text: string;
  icon: SvgIcon;
  onClick?: () => void;
}

/**
 * Button component with an icon and text label
 * Features hover scale animation and icon rotation
 */
export const IconButton = ({
  className,
  text,
  icon,
  onClick
}: IconButtonProps) => {
  const glowEvents = useCursorGlow<HTMLDivElement>();

  return (
    <button 
      onClick={onClick}
      className="group transform transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
    >
      <Border
        {...glowEvents}
        className={twMerge(
          "cursor-glow-button h-fit w-fit border-body-200/50 bg-white/80 p-4 text-body-800 shadow-lg backdrop-blur-md transition-all duration-300 hover:shadow-xl dark:border-body-700/50 dark:bg-body-800/80 dark:text-body-100 dark:shadow-body-950/50",
          className
        )}
      >
        <div className="flex w-48 items-center justify-center gap-3">
          <Icon icon={icon} />
          <span className="m-auto text-base font-semibold">{text}</span>
        </div>
      </Border>
    </button>
  );
};
