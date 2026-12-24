import { Link } from 'react-router-dom';
import { HardDrive, LockKeyhole, Archive, ArrowRight } from 'lucide-react';
import Container from '../common/Container';

const points = [
  {
    title: 'Available offline',
    text: 'Your records live on your device. No website account is needed.',
    icon: HardDrive,
  },
  {
    title: 'Encrypted storage',
    text: 'Set your own master password before adding private records.',
    icon: LockKeyhole,
  },
  {
    title: 'Manual backups',
    text: 'Export an encrypted file before changing phones. There is no cloud backup.',
    icon: Archive,
  },
];

export default function PrivacySection() {
  return (
    <section className="border-b border-cova-border" aria-label="Privacy and security">
      <Container className="grid items-start gap-6 py-7 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
        {points.map(({ title, text, icon: Icon }) => (
          <div className="flex gap-3" key={title}>
            <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-cova-accent" />
            <div>
              <h2 className="text-base font-semibold">{title}</h2>
              <p className="mt-1 text-sm text-cova-muted">{text}</p>
            </div>
          </div>
        ))}
        <Link
          to="/security"
          className="inline-flex min-h-11 items-center gap-2 self-center text-sm font-semibold text-cova-accent hover:underline"
        >
          Security &amp; limitations <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </Container>
    </section>
  );
}
