import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatPeso, savingsPercent } from '../../lib/demoMoney';
import {
  applyEntry,
  initialPreview,
  previewBalance,
  foodBudget,
  openingBalance,
  savingsTarget,
  type EntryKind,
} from '../../lib/financePreview';

export default function WalletPanel() {
  const [data, setData] = useState(initialPreview);
  const [saving, setSaving] = useState(false);
  const [kind, setKind] = useState<EntryKind>('expense');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const value = saving ? data.saved : data.food;
  const target = saving ? savingsTarget : foodBudget;
  const remaining = target - value;
  const percent = savingsPercent(value, target);
  const balance = saving ? data.saved : previewBalance(data);
  const action = saving ? 'contribution' : kind;
  function clear() {
    setError('');
    setMessage('');
  }
  return (
    <section
      aria-label="Interactive finance preview"
      className="surface-card min-w-0 text-sm tabular-nums [overflow-wrap:anywhere]"
    >
      <div className="flex flex-wrap items-center gap-x-5 border-b border-cova-border px-4 py-2 sm:px-6">
        {['My Wallet', 'Savings'].map((title, i) => (
          <button
            key={title}
            aria-pressed={saving === Boolean(i)}
            className="min-h-11 border-b-2 border-transparent text-base font-semibold text-cova-muted aria-pressed:border-cova-accent aria-pressed:text-cova-text"
            onClick={() => {
              setSaving(Boolean(i));
              clear();
            }}
          >
            {title}
          </button>
        ))}
        <span className="ml-auto text-xs text-cova-muted">Sample data</span>
      </div>
      <div className="space-y-4 p-4 sm:p-6">
        {saving ? (
          <>
            <h3 className="text-xl font-semibold">Weekend trip</h3>
            <p className="text-cova-muted">
              Try a contribution toward your goal. This example tracks savings separately from your wallet.
            </p>
          </>
        ) : (
          <>
            <p className="text-cova-muted">
              Starting balance{' '}
              <strong className="block text-2xl text-cova-text">{formatPeso(openingBalance)}</strong>
            </p>
            <div className="grid grid-cols-2 gap-3 text-cova-muted">
              <p className="rounded-btn border border-cova-border p-3">
                Income this month
                <strong className="block text-lg text-cova-success">{formatPeso(data.income)}</strong>
              </p>
              <p className="rounded-btn border border-cova-border p-3">
                Expenses this month
                <strong className="block text-lg text-cova-text">{formatPeso(data.expenses)}</strong>
              </p>
            </div>
          </>
        )}
        <div>
          <div className="flex flex-wrap justify-between gap-1">
            <strong>{saving ? 'Savings goal' : 'Food budget'}</strong>
            <span className={remaining < 0 ? 'text-cova-warning' : 'text-cova-muted'}>
              {remaining === 0
                ? saving
                  ? 'Goal reached'
                  : 'Budget used'
                : formatPeso(Math.abs(remaining)) + (remaining < 0 ? ' over budget' : ' left')}
            </span>
          </div>
          <p className="my-2 text-cova-muted">
            {formatPeso(value)} of {formatPeso(target)} {saving ? 'saved' : 'spent'}
          </p>
          <div
            className="h-2 overflow-hidden rounded-full bg-cova-elevated"
            role="progressbar"
            aria-label={saving ? 'Savings' : 'Food spending'}
            aria-valuenow={percent}
          >
            <div
              className={
                'h-full rounded-full transition-[width] duration-200 ' +
                (remaining < 0 ? 'bg-cova-warning' : 'bg-cova-violet')
              }
              style={{ width: percent + '%' }}
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-btn bg-cova-elevated p-3">
          <span className="text-xs font-semibold uppercase tracking-wide text-cova-muted">
            {saving ? 'Total saved' : 'Wallet balance'}
          </span>
          <strong id="preview-balance" key={balance} className="preview-in text-2xl">
            {formatPeso(balance)}
          </strong>
        </div>
        {(!saving || remaining > 0) && (
          <form
            key={action}
            onSubmit={(event) => {
              event.preventDefault();
              const form = event.currentTarget;
              const fields = new FormData(form);
              const result = applyEntry(
                data,
                action,
                String(fields.get('amount')),
                fields.get('category') === 'food',
              );
              if (!result.preview) {
                setError(result.error);
                setMessage('');
                return;
              }
              setData(result.preview);
              setError('');
              setMessage(
                saving && result.preview.saved === target
                  ? 'Goal reached!'
                  : 'Added ' +
                      action +
                      '. ' +
                      (saving
                        ? 'Total saved ' + formatPeso(result.preview.saved)
                        : 'Balance ' + formatPeso(previewBalance(result.preview))),
              );
              form.reset();
            }}
          >
            <div className="flex flex-wrap items-end gap-2">
              {!saving && (
                <label className="flex-1">
                  Entry
                  <select
                    className="input mt-1 w-full min-w-28"
                    value={kind}
                    onChange={(e) => {
                      setKind(e.target.value === 'income' ? 'income' : 'expense');
                      clear();
                    }}
                  >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </label>
              )}
              {action === 'expense' && (
                <label className="flex-1">
                  Category
                  <select name="category" className="input mt-1 w-full min-w-24">
                    <option value="food">Food</option>
                    <option value="other">Other</option>
                  </select>
                </label>
              )}
              <label className="min-w-24 flex-1">
                Amount (₱)
                <input
                  name="amount"
                  aria-invalid={!!error}
                  aria-describedby={error ? 'preview-error' : undefined}
                  className="input mt-1 w-full"
                  inputMode="decimal"
                  placeholder="100"
                  required
                  onChange={clear}
                />
              </label>
              <button className="btn-secondary">Add {action}</button>
            </div>
            {error && (
              <p role="alert" id="preview-error" className="field-error">
                {error}
              </p>
            )}
          </form>
        )}
        <div className="flex flex-wrap items-center justify-between gap-1 text-cova-muted">
          <p role="status">{message || 'Resets on refresh.'}</p>
          <button
            className="btn-ghost"
            onClick={() => {
              setData(initialPreview);
              clear();
              setMessage('Sample data restored.');
            }}
          >
            <RotateCcw size={15} aria-hidden />
            Reset
          </button>
        </div>
      </div>
    </section>
  );
}
