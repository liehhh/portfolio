import { profile } from '@/content/portfolio';

const nav: [string, string][] = [
  ['Work', '#work'],
  ['About', '#about'],
  ['Experience', '#cv'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
];

function Piped({ items, className }: { items: [string, string][]; className: string }) {
  return (
    <div className={className}>
      {items.map(([label, href], i) => (
        <span key={label} className="piped">
          {i > 0 && (
            <span aria-hidden="true" className="pipe">
              |
            </span>
          )}
          <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            {label}
          </a>
        </span>
      ))}
    </div>
  );
}

export default function Header() {
  const top: [string, string][] = [];
  if (profile.email) top.push(['email', `mailto:${profile.email}`]);
  top.push(['linkedin', profile.linkedin]);
  if (profile.resumeUrl) top.push(['cv.pdf', profile.resumeUrl]);
  return (
    <header className="site-header">
      <div className="brand-row">
        <a href="#top" className="brand" id="top" aria-label={`${profile.name} — back to top`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.jpg" alt="" className="brand-logo" width={548} height={364} />
          <span className="brand-name">{profile.name}</span>
          <span className="brand-tag">{profile.headline.toLowerCase()}</span>
        </a>
        <Piped className="top-links" items={top} />
      </div>
      <nav aria-label="Sections">
        <Piped className="nav" items={nav} />
      </nav>
    </header>
  );
}
