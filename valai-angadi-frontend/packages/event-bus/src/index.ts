export const emit = <T>(name: string, detail?: T) =>
  window.dispatchEvent(new CustomEvent(name, { detail }));
export const on = <T>(name: string, fn: (d: T) => void) => {
  const h = (e: Event) => fn((e as CustomEvent<T>).detail);
  window.addEventListener(name, h);
  return () => window.removeEventListener(name, h);
};
