import { about, contact, profile } from '@/content/portfolio';
import Bar from './Bar';

export default function Blurbs() {
  const { statement, notes, principles } = about;
  return (
    <section id="about" className="stack">
      <Bar source="Blurbs">{profile.name.split(' ')[0]}&apos;s Blurbs</Bar>
      <div className="blurbs">
        <div>
          <div className="lbl">About me:</div>
          <p>
            {statement.lead}
            <b>{statement.em}</b>
            {statement.rest}
          </p>
        </div>
        {notes.map((n) => (
          <div key={n.label}>
            <div className="lbl">{n.label}:</div>
            <p>{n.text}</p>
          </div>
        ))}
        <div>
          <div className="lbl">How I work:</div>
          <ul className="win-list">
            {principles.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <div>
          <div className="lbl">What I&apos;m looking for:</div>
          <p>{contact.lede}</p>
        </div>
        <div>
          <div className="lbl">Secrets:</div>
          <p>press ? on your keyboard.</p>
        </div>
      </div>
    </section>
  );
}
