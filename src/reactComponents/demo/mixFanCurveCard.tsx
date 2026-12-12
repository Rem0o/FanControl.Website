import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { icons } from "../../common/icons";
import Card from "../card";
import Select from "../select";
import {
  createMixFanCurve,
  type FanCurve,
  type MixFanCurve,
  mixFunctions
} from "./fanCurve";
import FanCurveCard from "./fanCurveCard";

export default function MixFanCurveCard({
  name,
  fanCurves,
  selectedFanCurvesDefault,
  showSourceCards
}: {
  name: string;
  fanCurves: FanCurve[];
  selectedFanCurvesDefault?: string[];
  showSourceCards?: boolean;
}) {
  const [selectedFanCurveNames, setSelectedFanCurveNames] = useState(
    selectedFanCurvesDefault ?? fanCurves.map((x) => x.name)
  );

  const selectedFanCurves = fanCurves.filter((x) =>
    selectedFanCurveNames.includes(x.name)
  );

  const [selectedFunction, setSelectedFunction] = useState(mixFunctions[0]);

  const addFromIndex = (index: number) => {
    let fc = fanCurves[index - 1];
    if (!selectedFanCurveNames.includes(fc.name)) {
      setSelectedFanCurveNames((current) => [...current, fc.name]);
    }
  };

  const fanCurve: MixFanCurve = createMixFanCurve(
    name,
    selectedFunction,
    selectedFanCurves
  );

  const suffix =
    selectedFanCurveNames.length > 0
      ? (selectedFanCurves.find((x) => x.getValue() == fanCurve.getValue())
          ?.name ?? "Average")
      : selectedFunction.name;

  const card = (
    <FanCurveCard iconPath={icons.mix} fanCurve={fanCurve}>
      <Select
        aria-label="Mix function"
        onChange={(e) =>
          setSelectedFunction(mixFunctions[e.target.selectedIndex])
        }
        value={fanCurve.selectedMixFunction.name}
        className="text-accent"
        label="Function"
      >
        {mixFunctions.map((f) => {
          return (
            <option key={f.name} value={f.name}>
              {f.name}
            </option>
          );
        })}
      </Select>
      <Select
        aria-label="Add a fan curve"
        value="default"
        onChange={(e) => addFromIndex(e.target.selectedIndex)}
        label=""
        className="mt-2"
      >
        <option key="-1" disabled value="default">
          Add a fan curve...
        </option>
        {fanCurves.map((fc, i) => (
          <option key={i}>{fc.name}</option>
        ))}
      </Select>

      {selectedFanCurves.map((x) => (
        <div
          key={x.name}
          className={twMerge(
            "mt-1 flex items-center justify-between gap-2 pl-1 text-xs tabular-nums",
            suffix == x.name || selectedFunction.name == "Average"
              ? "font-medium text-accent"
              : ""
          )}
        >
          <div className="min-w-0">
            <span className="mr-1">○</span> <span>{x.name}</span>
            <span className="whitespace-nowrap"> ({x.getValue()} %)</span>
          </div>
          <button
            aria-label={`Remove ${x.name}`}
            onClick={() =>
              setSelectedFanCurveNames(
                selectedFanCurveNames.filter((f) => f != x.name)
              )
            }
            className="shrink-0 cursor-pointer rounded px-2 py-1 text-xs font-semibold text-accent hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
          >
            X
          </button>
        </div>
      ))}
    </FanCurveCard>
  );

  if (!showSourceCards) return card;

  return (
    <div className="flex flex-col items-center gap-2 min-[400px]:flex-row min-[400px]:items-stretch">
      {card}
      <div className="grid grid-cols-3 gap-2 min-[400px]:grid-cols-1 min-[400px]:grid-rows-3">
        {fanCurves.map((curve) => (
          <Card
            key={curve.name}
            className="flex w-[76px] flex-col justify-between gap-2 rounded-xl p-2.5 text-left shadow-md"
          >
            <div className="flex items-center gap-1 text-sm font-semibold">
              <svg aria-hidden="true" className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
                <path fill="currentColor" d={icons.graph} />
              </svg>
              {curve.name}
            </div>
            <div className="text-xs tabular-nums">
              {curve.getValue()} %
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
