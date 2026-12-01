const paths = {
  mail: (
    <>
      <rect x="1" y="3" width="12" height="8" />
      <path d="M1 3l6 5 6-5" />
    </>
  ),
  doc: (
    <>
      <path d="M3 1h6l3 3v9H3z" />
      <path d="M5 7h5M5 9.5h5" />
    </>
  ),
  square: (
    <>
      <rect x="1.5" y="1.5" width="11" height="11" />
      <circle cx="7" cy="7" r="2.6" />
    </>
  ),
  star: <path d="M2 7h10M7 2v10M3.5 3.5l7 7M10.5 3.5l-7 7" />,
  in: (
    <>
      <rect x="1.5" y="1.5" width="11" height="11" />
      <path d="M4.5 6v4M4.5 4v.1M7 10V6m0 1.5c0-1 2.5-2 2.5.5V10" />
    </>
  ),
  code: <path d="M4.5 4L1.5 7l3 3M9.5 4l3 3-3 3" />,
};

export type IconName = keyof typeof paths;

export default function Icon({ name }: { name: IconName }) {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3">
      {paths[name]}
    </svg>
  );
}
