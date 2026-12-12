import { useRef, useState } from "react";
import { useInterval } from "../../common/hooks";
import {
  createTempSource,
  stepSimulatedTempSource,
  type SimulatedTemperatureSource
} from "./temperatureSource";

export function useSimulatedTempSources(initialSources: SimulatedTemperatureSource[]) {
  const [sources, setSources] = useState(initialSources);
  const tick = useRef(0);

  useInterval(1000, () => {
    tick.current += 1;
    setSources(sources.map((source) => stepSimulatedTempSource(source, tick.current)));
  });

  return sources.map((source) => createTempSource(source.name, Math.round(source.value)));
}
