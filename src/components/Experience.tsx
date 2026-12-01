import { experience, profile } from '@/content/portfolio';
import Bar from './Bar';

export default function Experience() {
  const cv = profile.resumeUrl
    ? { label: 'download cv', href: profile.resumeUrl }
    : { label: 'full profile', href: profile.linkedin };
  return (
    <section id="cv" className="stack">
      <Bar source="Experience" link={cv}>
        {profile.name.split(' ')[0]}&apos;s Experience
      </Bar>
      <table className="cv">
        <tbody>
          {experience.map((e) => (
            <tr key={e.when + e.org}>
              <td className="when">{e.when}</td>
              <td>
                <b>{e.role}</b>, {e.org}
                <br />
                <span className="muted">{e.tag}</span>
                {e.details && (
                  <ul className="cv-details">
                    {e.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
