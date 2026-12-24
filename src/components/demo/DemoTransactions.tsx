import { useState } from 'react';
import { Plus, Receipt } from 'lucide-react';
import type { DemoWallet, DemoWalletRecord } from '../../data/demoData';
import { formatPeso, parseCentavos, walletSummary } from '../../lib/demoMoney';
import { Field, FormCard, PageHeader, Panel, addToast } from './DemoScreens';

interface Props {
  tracker: boolean;
  wallets: DemoWallet[];
  records: DemoWalletRecord[];
  onRecord: (record: DemoWalletRecord) => void;
}

const categories = ['Food', 'Transport', 'Freelance', 'Bills', 'Other'];

export default function DemoTransactions({ tracker, wallets, records, onRecord }: Props) {
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [wallet, filterWallet] = useState('');
  const [category, filterCategory] = useState('');
  const action = tracker ? 'Record expense' : 'Add transaction';
  const rows = records.filter(
    (record) =>
      (!wallet || record.walletId === wallet) &&
      (!category || record.category === category) &&
      record.description.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const summary = walletSummary(wallets, rows);

  function submit(form: HTMLFormElement) {
    const fields = new FormData(form);
    const description = String(fields.get('description')).trim();
    const walletId = String(fields.get('wallet'));
    const centavos = parseCentavos(String(fields.get('amount')));
    if (!description) return setError('Enter a description.');
    if (!centavos)
      return setError('Use a positive amount up to ₱999,999,999.99 with at most two decimal places.');
    if (!wallets.some((item) => item.id === walletId)) return setError('Choose a sample wallet.');
    onRecord({
      id: 'record-' + Date.now(),
      type: !tracker && fields.get('type') === 'income' ? 'income' : 'expense',
      description,
      walletId,
      centavos,
      category: String(fields.get('category')),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    });
    setAdding(false);
    setQuery('');
    filterCategory('');
    filterWallet('');
    addToast(
      tracker
        ? 'Expense tracked. Wallet balances are unchanged.'
        : 'Transaction added to your sample wallet.',
      'success',
    );
  }

  const walletOptions = wallets.map((item) => (
    <option key={item.id} value={item.id}>
      {item.name}
    </option>
  ));
  const categoryOptions = categories.map((item) => <option key={item}>{item}</option>);
  return (
    <div className="mx-auto max-w-5xl p-4 demo-sm:p-6">
      <PageHeader
        icon={Receipt}
        title={tracker ? 'Wallet Tracker' : 'PeraLog'}
        subtitle={
          tracker
            ? 'Track spending separately. These expenses never change wallet balances.'
            : 'Income and expenses update your sample wallets.'
        }
        actions={
          <button
            className="btn btn-primary"
            disabled={adding}
            onClick={() => {
              setError('');
              setAdding(true);
            }}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {action}
          </button>
        }
      />
      {adding && (
        <FormCard title={action} onClose={() => setAdding(false)} onSubmit={submit} error={error}>
          <Field label="Description" htmlFor="transaction-description" required>
            <input
              className="input w-full"
              id="transaction-description"
              name="description"
              required
              maxLength={80}
            />
          </Field>
          <div className="grid gap-3 demo-sm:grid-cols-2">
            <Field label="Amount (₱)" htmlFor="transaction-amount" required>
              <input
                className="input w-full"
                name="amount"
                id="transaction-amount"
                inputMode="decimal"
                required
              />
            </Field>
            {!tracker && (
              <Field label="Type" htmlFor="transaction-type">
                <select className="input w-full" id="transaction-type" name="type">
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </Field>
            )}
            <Field label="Wallet" htmlFor="transaction-wallet">
              <select className="input w-full" name="wallet" id="transaction-wallet">
                {walletOptions}
              </select>
            </Field>
            <Field label="Category" htmlFor="transaction-category">
              <select className="input w-full" name="category" id="transaction-category">
                {categoryOptions}
              </select>
            </Field>
          </div>
        </FormCard>
      )}
      <div className="mb-4 grid gap-3 demo-sm:grid-cols-3">
        <label className="text-sm">
          Search
          <input
            type="search"
            className="input mt-1 w-full"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label className="text-sm">
          Wallet
          <select className="input mt-1 w-full" value={wallet} onChange={(e) => filterWallet(e.target.value)}>
            <option value="">All wallets</option>
            {walletOptions}
          </select>
        </label>
        <label className="text-sm">
          Category
          <select
            className="input mt-1 w-full"
            value={category}
            onChange={(e) => filterCategory(e.target.value)}
          >
            <option value="">All categories</option>
            {categoryOptions}
          </select>
        </label>
      </div>
      <Panel title={tracker ? 'Tracked expenses' : 'Transactions'} hint={rows.length + ' shown'}>
        <p className="mb-3 flex flex-wrap gap-4 text-sm font-semibold" aria-live="polite">
          {!tracker && <span>Income {formatPeso(summary.income)}</span>}
          <span>Expenses {formatPeso(summary.expenses)}</span>
        </p>
        {rows.length === 0 && (
          <p className="text-sm text-cova-muted">No matches. Try another search or adjust the filters.</p>
        )}
        <ul className="divide-y divide-cova-border">
          {rows.map((row) => (
            <li key={row.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
              <div className="min-w-0">
                <p className="break-words font-medium">{row.description}</p>
                <p className="break-words text-xs text-cova-muted">
                  {wallets.find((item) => item.id === row.walletId)?.name} · {row.category} · {row.date}
                </p>
              </div>
              <span className={row.type === 'income' ? 'text-cova-success' : 'text-cova-danger'}>
                {row.type === 'income' ? '+' : '−'}
                {formatPeso(row.centavos)}
              </span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
