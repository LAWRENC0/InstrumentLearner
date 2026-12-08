// Line icons for the navigation, drawn for this app on a 24 px grid.
const PATHS = {
  guitar: (
    <>
      <path d="M14 10 20 4M18 2l4 4M9.5 9.5a4 4 0 0 0-5.6 1.2c-.8 1.3-.4 2.2-1.6 3.4a3 3 0 0 0 0 4.2l1.9 1.9a3 3 0 0 0 4.2 0c1.2-1.2 2.1-.8 3.4-1.6a4 4 0 0 0 1.2-5.6L9.5 9.5Z" />
      <circle cx="9" cy="15" r="1.4" />
    </>
  ),
  trumpet: <><path d="M2 11h12l6-4v10l-6-4H2z" /><path d="M6 11V7M9 11V7M12 11V7" /></>,
  piano: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M8 4v9M12 4v9M16 4v9M8 13v7M12 13v7M16 13v7" /></>,
  drums: <><ellipse cx="12" cy="9" rx="8" ry="3" /><path d="M4 9v7c0 1.7 3.6 3 8 3s8-1.3 8-3V9M8 2l3 6M16 2l-3 6" /></>,
  earTraining: <><path d="M6 9a6 6 0 1 1 10.5 4c-1.4 1.6-2.5 2.4-2.5 4.5a3 3 0 0 1-5.5 1.6" /><path d="M9.5 9a2.5 2.5 0 1 1 4 2" /></>,
  theory: <><path d="M2 5c3-1.5 6-1.5 10 1 4-2.5 7-2.5 10-1v14c-3-1.5-6-1.5-10 1-4-2.5-7-2.5-10-1z" /><path d="M12 6v14" /></>,
  feedback: <path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.2-4.6A8 8 0 1 1 21 12Z" />,
};

export default function Icon({ name, className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
