/**
 * Tiny localStorage-backed store for `useSyncExternalStore`.
 * Server and first client render use `fallback`; the saved value is picked up
 * right after hydration, without calling setState inside an effect.
 */
export function createLocalStore<T extends string>(
  key: string,
  isValid: (v: string | null) => v is T,
  fallback: T,
) {
  const listeners = new Set<() => void>();

  return {
    subscribe(cb: () => void) {
      listeners.add(cb);
      window.addEventListener("storage", cb);
      return () => {
        listeners.delete(cb);
        window.removeEventListener("storage", cb);
      };
    },
    getSnapshot(): T {
      const v = localStorage.getItem(key);
      return isValid(v) ? v : fallback;
    },
    getServerSnapshot: (): T => fallback,
    set(value: T) {
      localStorage.setItem(key, value);
      listeners.forEach((l) => l());
    },
  };
}
