import { useState } from 'react';
import { Play, Plus } from 'lucide-react';
import SEO from '../components/common/SEO';
import HeroSection from '../components/sections/HeroSection';
import ModulesSection from '../components/sections/ModulesSection';
import { faqs } from '../data/faqs';
import { createInitialDemoState } from '../data/demoData';
import Container from '../components/common/Container';
import Button from '../components/buttons/Button';
import PrivacySection from '../components/sections/PrivacySection';
import DownloadSection from '../components/sections/DownloadSection';

export default function Home() {
  const [data] = useState(() => createInitialDemoState());
  return (
    <>
      <SEO
        title="Your personal vault for Android"
        description="Manage passwords, notes, tasks and spending on your Android device. Explore Cova Vault with fictional data or download the Android app."
      />
      <HeroSection data={data} />
      <PrivacySection />
      <ModulesSection data={data} />
      <section className="border-y border-cova-border bg-cova-surface">
        <Container className="flex flex-wrap items-center justify-between gap-6 py-9">
          <div>
            <h2 className="text-2xl font-bold">Try a sample vault</h2>
            <p className="mt-2 max-w-prose text-cova-muted">
              Find a login, finish a task and add to a savings goal. Use fictional details only. Refresh to
              reset the demo.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button to="/demo?tour=1">
              <Play className="h-4 w-4" aria-hidden="true" />
              Start guided tour
            </Button>
            <Button variant="secondary" to="/demo">
              Explore on your own
            </Button>
          </div>
        </Container>
      </section>
      <DownloadSection />
      <section className="py-12">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-5 text-section-title font-bold">Common questions</h2>
            {faqs.map((item) => (
              <details key={item.id} className="group border-b border-cova-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold">
                  {item.question}
                  <Plus
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-cova-accent transition-transform group-open:rotate-45"
                  />
                </summary>
                <p className="pb-5 text-cova-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
