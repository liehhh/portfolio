import { about, capabilities, contactLinks, experience, marquee, profile } from '@/content/portfolio';
import { siteUrl } from '@/lib/site';
import Bar from './Bar';
import Icon, { type IconName } from './Icon';
import LocalTime from './LocalTime';
import NowPlaying from './NowPlaying';

function iconFor(l: { href: string; kind: string }): IconName {
  if (l.href.startsWith('mailto:')) return 'mail';
  if (l.href.includes('linkedin.com')) return 'in';
  if (l.href.includes('github.com')) return 'code';
  if (l.kind === 'download') return 'doc';
  return 'star';
}

export default function Sidebar() {
  const links = contactLinks().filter((l) => l.kind === 'social');
  const now = experience[0];
  const skills: [string, string][] = [
    ...capabilities.map((c): [string, string] => [c.title, c.items.join('. ') + '.']),
    ['Stack', marquee.stack.join(', ') + '.'],
    ['Focus', marquee.themes.join(', ') + '.'],
  ];

  return (
    <aside className="sidebar">
      <div className="profile">
        <h1>{profile.name}</h1>
        <div className="profile-row">
          <div className="avatar">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.jpg" alt="Beka's logo: power-line pylons against a pale sky" width="170" height="121" />
          </div>
          <div className="profile-facts">
            <div>{profile.location}</div>
            <div>{profile.headline}</div>
            <div className="muted">
              now: <b className="ink">{now.role}</b> at {now.org}
            </div>
          </div>
        </div>
        <LocalTime timeZone={profile.timeZone} />
      </div>

      <p className="mood">
        <b>Studying:</b> {about.notes.find((n) => n.label === 'Studying')?.text}
      </p>

      <NowPlaying />

      <section id="contact" className="box">
        <Bar>Contacting {profile.name.split(' ')[0]}</Bar>
        <ul className="contact-grid">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} {...(l.href.startsWith('mailto:') ? {} : l.kind === 'download' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
                <Icon name={iconFor(l)} />
                <span>{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="box url-box">
        <b>Portfolio URL:</b>
        <br />
        {siteUrl().host}
      </div>

      <section id="skills" className="box">
        <Bar>{profile.name.split(' ')[0]}&apos;s Skills</Bar>
        <table className="interests">
          <tbody>
            {skills.map(([k, v]) => (
              <tr key={k}>
                <th scope="row">{k}</th>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </aside>
  );
}
