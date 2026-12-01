'use client';

import { useId, useState } from 'react';
import { useSource } from './SourcesProvider';

interface Props {
  children: React.ReactNode;
  link?: { label: string; href: string };
  source?: string;
}

// The black section header bar. Optional [link] on the right, and an
// optional [view source] toggle that prints the component's own code.
export default function Bar({ children, link, source }: Props) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const code = useSource(source);

  return (
    <>
      <div className="bar">
        <h2>{children}</h2>
        <div className="bar-links">
          {code && (
            <button type="button" className="bar-btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
              [{open ? 'hide source' : 'view source'}]
            </button>
          )}
          {link && (
            <a href={link.href} {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              [{link.label}]
            </a>
          )}
        </div>
      </div>
      {code && open && (
        <figure className="source" id={id}>
          <figcaption>
            src/components/{source}.tsx · {code.split('\n').length} lines
          </figcaption>
          <pre>
            <code>
              {code.split('\n').map((line, i) => (
                <span key={i} className="ln">
                  {line || ' '}
                </span>
              ))}
            </code>
          </pre>
        </figure>
      )}
    </>
  );
}
