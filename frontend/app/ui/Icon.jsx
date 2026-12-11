export default function Icon({ type }) {
  const paths = {
    play: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="3" />
        <path d="m9 7 7 5-7 5z" />
      </>
    ),
    edit: (
      <>
        <path d="M13 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8" />
        <path d="m9 12 9-9 3 3-9 9-4 1z" />
      </>
    ),
    mentor: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="3" />
        <circle cx="12" cy="9" r="3" />
        <path d="M5 21c1-7 13-7 14 0" />
      </>
    ),
  };
  return (
    <svg
      className="line-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[type]}
    </svg>
  );
}
