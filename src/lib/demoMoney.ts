import type { DemoWallet, DemoWalletRecord } from '../data/demoData';

const pesos = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export const formatPeso = (centavos: number) => pesos.format(centavos / 100);

// Demo forms accept up to nine whole digits and two fractional digits.
export function parseCentavos(value: string): number | null {
  const match = /^(\d{1,9})(?:\.(\d{1,2}))?$/.exec(value.trim());
  if (!match) return null;
  return Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
}

export function savingsPercent(saved: number, target: number) {
  if (target <= 0) return 0;
  return saved >= target ? 100 : Math.min(99, Math.round((saved / target) * 100));
}

export function walletSummary(wallets: DemoWallet[], records: DemoWalletRecord[]) {
  const balances = new Map(wallets.map((wallet) => [wallet.id, wallet.startingCentavos]));
  let income = 0;
  let expenses = 0;
  for (const record of records) {
    const current = balances.get(record.walletId);
    if (current === undefined) continue;
    const credit = record.type === 'income';
    if (credit) income += record.centavos;
    else expenses += record.centavos;
    balances.set(record.walletId, current + (credit ? record.centavos : -record.centavos));
  }
  const balance = Array.from(balances.values()).reduce((sum, value) => sum + value, 0);
  return { balance, income, expenses, balances };
}
