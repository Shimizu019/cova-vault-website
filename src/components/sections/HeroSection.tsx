import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, LayoutDashboard, Play } from 'lucide-react';
import Container from '../common/Container';
import Badge from '../common/Badge';
import Button from '../buttons/Button';
import VaultSample from '../common/VaultSample';
import { recommendedRelease, releaseChannelLabel } from '../../config/site/site';
import { moduleMeta } from '../../data/moduleMeta';
import type { DemoState } from '../../data/demoData';

const screens = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'credentials', label: 'Credentials', icon: moduleMeta.credentials.icon },
  { id: 'wallet', label: 'Wallet', icon: moduleMeta.wallet.icon },
  { id: 'savings', label: 'Savings', icon: moduleMeta.savings.icon },
] as const;

function DevicePreview({ data }: { data: DemoState }) {
  const [screen, select] = useState<(typeof screens)[number]>(screens[0]);
  const path = screen.id === 'dashboard' ? '/demo' : '/demo?module=' + screen.id;
  const sample = (
    <div key={screen.id} className="preview-in">
      <p className="mb-[0.85em] text-[1.35em] font-bold leading-snug">
        {screen.id === 'dashboard' ? 'Good to see you, Demo.' : screen.label}
      </p>
      <VaultSample data={data} screen={screen.id} />
    </div>
  );
  return (
    <div className="mx-auto w-full min-w-0 max-w-[650px]">
      <Link
        to={path}
        aria-label={`Open ${screen.label} in the interactive demo`}
        className="group flex items-center justify-center gap-[3%] rounded-panel"
      >
        <div
          aria-hidden="true"
          className="w-[204px] shrink-0 rounded-[2rem] border-[5px] border-cova-border bg-cova-bg shadow-shot ring-1 ring-cova-faint/40 transition-colors [container-type:inline-size] group-hover:border-cova-primary sm:w-[33%]"
        >
          <div className="relative min-h-[40em] px-[1.2em] pb-[2em] text-[5cqi]">
            <div className="mx-auto mb-[1em] h-[0.95em] w-[4.2em] rounded-b-full bg-cova-border" />
            <div className="mb-[1.7em] flex items-center justify-between border-b border-cova-border pb-[1em]">
              <span className="font-bold text-cova-accent">Cova Vault</span>
              <span className="rounded-full bg-cova-primary/15 p-[0.5em] font-medium text-cova-accent">
                CU
              </span>
            </div>
            {sample}
            <span className="absolute inset-x-1/3 bottom-[1em] h-[0.3em] rounded-full bg-cova-faint" />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="hidden min-w-0 flex-1 overflow-hidden rounded-lg border border-cova-border bg-cova-bg shadow-float transition-colors [container-type:inline-size] group-hover:border-cova-primary sm:block"
        >
          <div className="min-h-[32em] text-[2.55cqi]">
            <div className="flex items-center justify-between border-b border-cova-border bg-cova-elevated px-[1em] py-[0.55em]">
              <span className="font-semibold">Cova Vault</span>
              <span className="text-cova-muted">Desktop preview</span>
            </div>
            <div className="grid min-h-[29.25em] grid-cols-[28%_1fr]">
              <div className="space-y-[0.5em] border-r border-cova-border bg-cova-surface px-[0.6em] py-[1.5em]">
                {screens.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center gap-[0.6em] rounded px-[0.6em] py-[0.55em] ${item.id === screen.id ? 'bg-cova-primary text-white' : 'text-cova-muted'}`}
                  >
                    <item.icon className="h-[1.1em] w-[1.1em]" />
                    {item.label}
                  </div>
                ))}
              </div>
              <div className="min-w-0 p-[1.4em]">{sample}</div>
            </div>
          </div>
        </div>
      </Link>
      <div
        role="group"
        aria-label="Sample vault previews"
        className="mt-4 flex flex-wrap justify-center gap-x-1 text-sm"
      >
        {screens.map((item) => (
          <button
            key={item.id}
            aria-pressed={item.id === screen.id}
            onClick={() => select(item)}
            className="min-h-11 border-b-2 border-transparent px-2 font-medium text-cova-muted hover:text-cova-text aria-pressed:border-cova-primary aria-pressed:text-cova-text max-[400px]:basis-[45%]"
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function HeroSection({ data }: { data: DemoState }) {
  return (
    <section className="border-b border-cova-border bg-cova-surface/60">
      <Container className="grid items-center gap-9 py-10 lg:grid-cols-[0.92fr_1.08fr] lg:py-12">
        <div className="min-w-0">
          <div className="flex flex-wrap gap-2">
            <Badge tone="success" dot>
              Android available
            </Badge>
            <Badge tone="accent" dot>
              Windows coming soon
            </Badge>
          </div>
          <h1 className="mt-5 text-display font-bold">Cova Vault</h1>
          <p className="mt-4 max-w-[50ch] text-lg leading-relaxed text-cova-muted">
            Keep passwords, notes, tasks and finances together on your Android device. Open your vault
            offline, without an account or cloud sync.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button to="/download" size="lg" className="min-h-12 lg:px-4 xl:px-6">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download for Android
            </Button>
            <Button to="/demo" variant="secondary" size="lg" className="min-h-12 lg:px-4 xl:px-6">
              <Play className="h-4 w-4" aria-hidden="true" />
              Try interactive demo
            </Button>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-cova-muted">
            {recommendedRelease && (
              <>
                {releaseChannelLabel(recommendedRelease)} {recommendedRelease.tag} ·{' '}
                {recommendedRelease.apkSize} ·{' '}
              </>
            )}
            Android 7.0+
          </p>
          <p className="mt-1 text-sm text-cova-faint">
            Free and open source ·{' '}
            <Link className="underline underline-offset-4 hover:text-cova-text" to="/changelog">
              Release history
            </Link>
          </p>
        </div>
        <DevicePreview data={data} />
      </Container>
    </section>
  );
}
