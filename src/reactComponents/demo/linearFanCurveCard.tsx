import { useEffect, useState } from "react";
import { icons } from "../../common/icons";
import Select from "../select";
import FanCurveCard from "./fanCurveCard";
import type { TemperatureSource } from "./temperatureSource";
import { createlinearFanCurve, type LinearFanCurveConfig } from "./fanCurve";

export default function LinearFanCurveCard({
  name,
  linearFanCurve,
  availableTemperatures
}: {
  name: string;
  linearFanCurve: LinearFanCurveConfig;
  availableTemperatures: TemperatureSource[];
}) {
  const [fanCurveConfig, setFanCurveConfig] = useState(linearFanCurve);
  const selectedTemperature =
    availableTemperatures.find((t) => t.name === fanCurveConfig.selectedTemperature?.name) ??
    fanCurveConfig.selectedTemperature;
  const fanCurve = createlinearFanCurve(
    name,
    { ...fanCurveConfig, selectedTemperature },
    availableTemperatures
  );

  useEffect(() => {
    setFanCurveConfig((current) => ({
      ...current,
      selectedTemperature: linearFanCurve.selectedTemperature
    }));
  }, [linearFanCurve.selectedTemperature?.name]);

  return (
    <FanCurveCard iconPath={icons.linear} fanCurve={fanCurve}>
      <Select
        onChange={(e) =>
          setFanCurveConfig({
            ...fanCurveConfig,
            selectedTemperature: availableTemperatures[e.target.selectedIndex]
          })
        }
        value={
          selectedTemperature != null
            ? getSelectOptionValue(selectedTemperature)
            : ""
        }
        className="text-accent"
        label="Temperature Source"
      >
        {availableTemperatures.map((t) => {
          return (
            <option key={t.name} value={getSelectOptionValue(t)}>
              {getSelectOptionValue(t)}
            </option>
          );
        })}
      </Select>
      <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
        <CardNumberInput
          onChange={(v) =>
            setFanCurveConfig({
              ...fanCurveConfig,
              minimumTemp: Number.parseInt(v.target.value)
            })
          }
          value={fanCurveConfig.minimumTemp}
          label="Min. temp."
          unit="°C"
        />
        <CardNumberInput
          onChange={(v) =>
            setFanCurveConfig({
              ...fanCurveConfig,
              maximumTemp: Number.parseInt(v.target.value)
            })
          }
          value={fanCurveConfig.maximumTemp}
          label="Max. temp."
          unit="°C"
        />
        <CardNumberInput
          onChange={(v) =>
            setFanCurveConfig({
              ...fanCurveConfig,
              minimumSpeed: Number.parseInt(v.target.value)
            })
          }
          value={fanCurveConfig.minimumSpeed}
          label="Min. speed"
          unit="%"
        />
        <CardNumberInput
          onChange={(v) =>
            setFanCurveConfig({
              ...fanCurveConfig,
              maximumSpeed: Number.parseInt(v.target.value)
            })
          }
          value={fanCurveConfig.maximumSpeed}
          label="Max. speed"
          unit="%"
        />
      </div>
    </FanCurveCard>
  );
}

function CardNumberInput(
  props: React.InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    unit: string;
  }
) {
  const { label, unit, ...attr } = props;

  return (
    <label className="block min-w-0 text-xs text-white/75">
      {label}
      <span className="flex items-center border-b border-white/60 focus-within:border-accent focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent">
        <input
          className="min-w-0 flex-1 bg-transparent py-0.5 text-sm text-white tabular-nums outline-none"
          type="number"
          aria-label={`${label} (${unit})`}
          {...attr}
          min={0}
          max={100}
        />
        <span aria-hidden="true" className="ml-1 shrink-0 text-sm">
          {unit}
        </span>
      </span>
    </label>
  );
}

function getSelectOptionValue(t: TemperatureSource): string {
  return `${t?.value} °C - ${t.name}`;
}
