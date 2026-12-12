import type { FanCurve } from "./fanCurve";
import MixFanCurveCard from "./mixFanCurveCard";
import { createSimulatedTempSource } from "./temperatureSource";
import { useSimulatedTempSources } from "./useSimulatedTempSources";

const initialSources = [
  createSimulatedTempSource("CPU", 48, 5, 0.02),
  createSimulatedTempSource("GPU", 48, -5, 0.02),
  createSimulatedTempSource("SSD", 38, 0, 0.005)
];

export const DemoMixFanCurveCard = () => {
  const sources = useSimulatedTempSources(initialSources);

  // The demo curves use the simulated temperatures directly as percentages.
  const mockedFanCurves: FanCurve[] = sources.map((source) => ({
    name: source.name,
    getValue: () => source.value
  }));

  return (
    <MixFanCurveCard
      name="Demo Case Fans"
      fanCurves={mockedFanCurves}
      showSourceCards
      selectedFanCurvesDefault={mockedFanCurves
        .slice(0, 2)
        .map((x) => x.name)}
    />
  );
};
