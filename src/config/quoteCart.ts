// Articles de la demande de devis, conservés dans le navigateur du visiteur.
export interface QuoteItem {
  key: string;
  machineId?: string; // absent pour un article décrit librement
  label?: string;
  qty: number;
}

const KEY = 'mgi_quote_items';

export function loadQuoteItems(): QuoteItem[] {
  try {
    const data = JSON.parse(window.localStorage.getItem(KEY) || '[]');
    return Array.isArray(data) ? data.filter((i) => i && i.key && i.qty > 0) : [];
  } catch {
    return [];
  }
}

export function saveQuoteItems(items: QuoteItem[]): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    // Stockage indisponible : la liste reste valable le temps de la page.
  }
}

export function withMachine(items: QuoteItem[], machineId: string): QuoteItem[] {
  return items.some((i) => i.machineId === machineId)
    ? items
    : [...items, { key: machineId, machineId, qty: 1 }];
}

export function addMachineToQuote(machineId: string): void {
  saveQuoteItems(withMachine(loadQuoteItems(), machineId));
}
