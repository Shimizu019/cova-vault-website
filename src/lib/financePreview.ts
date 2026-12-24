import { formatPeso, parseCentavos } from './demoMoney';

// Fictional amounts are stored in centavos. The preview never reads or writes a vault.
export const openingBalance = 100_000;
export const foodBudget = 100_000;
export const savingsTarget = 300_000;
export const initialPreview = {
  income: 250_000,
  expenses: 145_000,
  food: 80_000,
  saved: 120_000,
};

export type Preview = typeof initialPreview;
export type EntryKind = 'income' | 'expense' | 'contribution';

export function previewBalance(preview: Preview) {
  return openingBalance + preview.income - preview.expenses;
}

export function applyEntry(preview: Preview, kind: EntryKind, amount: string, food: boolean) {
  const cents = parseCentavos(amount);
  if (!cents)
    return { error: 'Enter a positive amount up to ₱999,999,999.99 with at most two decimal places.' };
  if (kind === 'contribution') {
    const remaining = savingsTarget - preview.saved;
    if (cents > remaining) return { error: 'Enter up to ' + formatPeso(remaining) + ' to reach your goal.' };
    return { preview: { ...preview, saved: preview.saved + cents } };
  }
  if (kind === 'income') return { preview: { ...preview, income: preview.income + cents } };
  return {
    preview: {
      ...preview,
      expenses: preview.expenses + cents,
      food: preview.food + (food ? cents : 0),
    },
  };
}
