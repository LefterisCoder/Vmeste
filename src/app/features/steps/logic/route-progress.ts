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

/** Where on the line someone is who walked this share of it, from 0 to 1. */
export function pointAt(
  stops: readonly RouteStop[],
  share: number,
): { readonly x: number; readonly y: number } {
  const distances = cumulativeDistances(stops);
  const walked = share * (distances.at(-1) ?? 0);
  const index = Math.max(
    1,
    distances.findIndex((distance) => distance >= walked),
  );
  const [from, to] = [stops[index - 1], stops[index]];
  const part = (walked - distances[index - 1]) / (distances[index] - distances[index - 1]);
  return { x: from.x + (to.x - from.x) * part, y: from.y + (to.y - from.y) * part };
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
