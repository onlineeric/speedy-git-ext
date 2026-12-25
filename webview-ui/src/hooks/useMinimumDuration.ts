import { useEffect, useRef, useState } from 'react';

/** `active`, but once true it stays true for at least `durationMs`, so a short-lived state can be seen. */
export function useMinimumDuration(active: boolean, durationMs: number): boolean {
  const [held, setHeld] = useState(active);
  // `performance.now()`, which a system clock correction cannot move backwards.
  const startedAt = useRef(0);
  if (active && !held) setHeld(true);

  useEffect(() => {
    if (active) {
      startedAt.current = performance.now();
      return;
    }
    const remaining = Math.max(0, startedAt.current + durationMs - performance.now());
    const timer = setTimeout(() => setHeld(false), remaining);
    return () => clearTimeout(timer);
  }, [active, durationMs]);

  return active || held;
}
