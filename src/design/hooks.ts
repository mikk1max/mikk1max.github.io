"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

// Tracks a media query after mount (false on the server, so the first paint is the safe layout).
export function useMedia(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return matches;
}

// prefers-reduced-motion without a hydration mismatch: the server and the hydrating client both
// answer false, then the real value arrives in the next render. The CSS in design.css shows every
// element in its final state under reduced motion, so nothing animates in that first moment either.
const RM = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(RM);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
export function useReduce() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(RM).matches,
    () => false,
  );
}
