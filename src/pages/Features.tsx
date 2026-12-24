import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import FeatureCard from '../components/cards/FeatureCard';
import MoneySection from '../components/sections/MoneySection';
import { features } from '../data/features';

const firstRow = ['credentials', 'password-generator', 'activity-log'];
const orderedFeatures = [
  ...features.filter((feature) => firstRow.includes(feature.key)),
  ...features.filter((feature) => !firstRow.includes(feature.key)),
];

export default function Features() {
  return (
    <>
      <SEO
        title="Features"
        description="Explore Cova Vault for Android. Try a sample monthly budget, add to a savings goal and find guides for all the vault tools."
      />
      <Container className="page-spacing">
        <SectionHeading
          as="h1"
          eyebrow="Features & finance"
          title="Everything in one secure vault"
          subtitle="Keep passwords, notes, tasks and money records together. Open your vault offline on your Android device."
        />
        <div className="mt-10 lg:mt-16">
          <MoneySection />
        </div>
        <section className="mt-12 lg:mt-16" aria-label="All features">
          <h2 className="sr-only">All vault features</h2>
          <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {orderedFeatures.map((feature) => (
              <FeatureCard key={feature.key} feature={feature} />
            ))}
          </div>
        </section>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <Link to="/download" className="btn btn-primary">
            Download for Android
          </Link>
          <Link to="/security" className="btn btn-secondary">
            How your vault works
          </Link>
        </div>
      </Container>
    </>
  );
}
