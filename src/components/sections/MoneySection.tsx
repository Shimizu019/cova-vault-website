import { ArrowRight } from 'lucide-react';
import Button from '../buttons/Button';
import WalletPanel from '../common/WalletPanel';

export default function MoneySection() {
  return (
    <section aria-labelledby="finance-title" className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
      <div>
        <p className="section-kicker">PeraLog · My Wallet</p>
        <h2 id="finance-title" className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
          Money, kept alongside everything else
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-cova-muted">
          Record income and expenses in PeraLog. My Wallet shows how much you have left, starting with the
          balance you set for the month.
        </p>
        <ul className="my-6 list-disc space-y-2 pl-5 text-[0.95rem] marker:text-cova-accent">
          <li>Review spending by month and category.</li>
          <li>Set a food budget and see how much remains.</li>
          <li>Calculate change when paying with cash.</li>
          <li>Track progress toward a savings goal.</li>
        </ul>
        <Button to="/demo?module=peralog">
          Explore interactive demo <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
      <WalletPanel />
    </section>
  );
}
