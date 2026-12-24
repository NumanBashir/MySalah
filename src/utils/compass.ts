// Signed clockwise turn, including crossings of north.
export function turnTo(from: number, to: number) {
  return ((to - from + 540) % 360) - 180;
}

export function smoothHeading(from: number, target: number, elapsedMs: number) {
  const delta = turnTo(from, target);
  if (Math.abs(delta) < 0.15) return target;
  return (from + delta * (1 - Math.exp(-elapsedMs / 95)) + 360) % 360;
}
