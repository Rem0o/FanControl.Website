type TemperatureSource = {
  value: number;
  name: string;
};

type SimulatedTemperatureSource = TemperatureSource & {
  baseline: number;
  target: number;
  drift: number;
  spikeChance: number;
};

const randomBetween = (min: number, max: number) =>
  Math.random() * (max - min) + min;

function createTempSource(name: string, value: number): TemperatureSource {
  return {
    name: name,
    value: value
  };
}

function createSimulatedTempSource(
  name: string,
  value: number,
  drift: number,
  spikeChance: number
): SimulatedTemperatureSource {
  return { ...createTempSource(name, value), baseline: value, target: value, drift, spikeChance };
}

function stepSimulatedTempSource(
  source: SimulatedTemperatureSource,
  tick: number
): SimulatedTemperatureSource {
  const baseline = source.baseline + Math.sin(tick / 3) * source.drift;
  const target = Math.random() < source.spikeChance
    ? baseline + randomBetween(8, 16)
    : baseline + (source.target - baseline) * 0.7;
  const change = (target - source.value) * 0.25 + randomBetween(-0.5, 0.5);
  return { ...source, target, value: source.value + Math.max(-2, Math.min(2, change)) };
}

export type { TemperatureSource, SimulatedTemperatureSource };

export { createTempSource, createSimulatedTempSource, stepSimulatedTempSource };
