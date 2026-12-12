import type { SvgIcon } from "../common/icons";
import { Icon } from "./icon";

const NiceHeader = ({ icon, text }: { icon?: SvgIcon; text: string }) => {
  return (
    <h3 className="mb-4 flex items-center gap-3 text-left text-xl font-semibold text-body-900 dark:text-white">
      {icon && <Icon icon={icon} className="h-7 w-7 shrink-0 text-primary-600 dark:text-primary-300" />}
      <span>{text}</span>
    </h3>
  );
};

const NiceSmallerHeader = ({
  icon,
  text
}: {
  icon?: SvgIcon;
  text: string;
}) => {
  return (
    <h4 className="mb-3 flex items-center text-left">
      {icon && <Icon icon={icon} className="mr-3 text-primary-600 dark:text-primary-300" />}

      <span className="text-lg font-semibold text-body-800 dark:text-body-200">{text}</span>
    </h4>
  );
};

export { NiceHeader, NiceSmallerHeader };
