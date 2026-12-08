// A demonstração usa as requisições estáticas do produto sem Service Worker.
export const transfers = {
  start: async () => {},
  pause: async () => {},
  prioritize: async () => {},
  refresh: async () => {},
};
export function showTransferStatus(container) { if (container) container.hidden = true; }
