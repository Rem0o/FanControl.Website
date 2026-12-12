import Card from "../card";
import type { FanCurve } from "./fanCurve";

const icon = (path: string) => (
  <svg aria-hidden="true" className="h-8 w-8 shrink-0" viewBox="0 0 24 24">
    <path fill="currentColor" d={path} />
  </svg>
);

type Props = {
  iconPath: string;
  fanCurve: FanCurve;
  controlValueSuffix?: string;
  children?: React.ReactNode;
};

export default function FanCurveCard({
  iconPath,
  fanCurve,
  controlValueSuffix,
  children
}: Props) {
  const value = fanCurve.getValue();
  const isValid = (number: number) => number >= 0 && number <= 100;

  return (
    <Card>
      <div className="flex w-56 flex-col text-white">
        <div className="mb-3 flex items-center gap-3">
          {icon(iconPath)}
          <div className="min-w-0 flex-1 border-b border-white/60 pb-1 text-sm font-medium">
            {fanCurve.name}
          </div>
        </div>
        <div>{children}</div>
        <div className="mt-3 flex justify-between text-base font-medium tabular-nums">
          <div>
            <span>{isValid(value) ? value.toFixed(1) : "-"} %</span>{" "}
            <span>{controlValueSuffix}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
