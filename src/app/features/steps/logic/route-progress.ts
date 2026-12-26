import { RouteStop } from '../data/walk-route';

export interface RouteProgress {
  /** Share of the route walked by each person, from 0 to 1. Together never more than 1. */
  readonly a: number;
  readonly b: number;
}

export function routeProgress(stepsA: number, stepsB: number, goal: number): RouteProgress {
  const a = Math.min(1, stepsA / goal);
  const b = Math.min(1 - a, stepsB / goal);
  return { a, b };
}

/** The first named stop that has not been reached yet, or null when the route is finished. */
export function nextStop(
  stops: readonly RouteStop[],
  totalSteps: number,
  goal: number,
): RouteStop | null {
  if (totalSteps >= goal) {
    return null;
  }
  const distances = cumulativeDistances(stops);
  const length = distances.at(-1) ?? 0;
  const walked = (totalSteps / goal) * length;
  return stops.find((stop, index) => stop.label && distances[index] > walked) ?? null;
}

function cumulativeDistances(stops: readonly RouteStop[]): readonly number[] {
  let distance = 0;
  return stops.map((stop, index) => {
    const previous = stops[index - 1];
    if (previous) {
      distance += Math.hypot(stop.x - previous.x, stop.y - previous.y);
    }
    return distance;
  });
}
