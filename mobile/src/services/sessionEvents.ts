type Listener = () => void;

const listeners = new Set<Listener>();

export const sessionEvents = {
  emitExpired(): void {
    listeners.forEach((listener) => listener());
  },

  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};
