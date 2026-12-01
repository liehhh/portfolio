import Blurbs from '@/components/Blurbs';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Layouts from '@/components/Layouts';
import Shortcuts from '@/components/Shortcuts';
import Sidebar from '@/components/Sidebar';
import { SourcesProvider } from '@/components/SourcesProvider';
import Work from '@/components/Work';
import { profile, site } from '@/content/portfolio';
import { getSources } from '@/lib/sources';
import { siteUrl } from '@/lib/site';

function JsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: siteUrl().toString(),
    jobTitle: 'Full-Stack Developer & AI Engineer',
    description: site.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Tbilisi',
      addressCountry: 'GE',
    },
    sameAs: [profile.linkedin, profile.github].filter(Boolean),
    knowsLanguage: ['ka', 'en'],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Business and Technology University',
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}

export default function Home() {
  return (
    <SourcesProvider sources={getSources()}>
      <div className="ground">
        {/* the view from the train: the photo slides past, very slowly */}
        <div className="window" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="window-strip" style={{ '--i': i } as React.CSSProperties} />
          ))}
        </div>
        <a href="#work" className="skip">
          skip to work
        </a>
        <div className="shell">
          <Header />
          <main className="panel">
            <Sidebar />
            <div className="content">
              <Work />
              <Blurbs />
              <Experience />
              <Layouts />
            </div>
          </main>
          <Footer />
        </div>
        <Shortcuts />
      </div>
      <JsonLd />
    </SourcesProvider>
  );
}
