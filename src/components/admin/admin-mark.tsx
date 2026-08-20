/** Brand lockup for the admin area — the site diamond, on a dark ground. */
export function AdminMark() {
  return (
    <div className="flex flex-col items-center gap-4">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-9 w-9 text-gold-400">
        <path
          d="M12 1.5 22.5 12 12 22.5 1.5 12 12 1.5Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M12 6.5 17.5 12 12 17.5 6.5 12 12 6.5Z"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeLinejoin="round"
          opacity="0.55"
        />
      </svg>

      <div className="flex flex-col items-center gap-1.5">
        <span className="font-display text-xl text-on-dark">Diamontina</span>
        <span className="font-sans text-[0.5625rem] font-medium uppercase tracking-[0.42em] text-gold-400">
          Smile
        </span>
      </div>
    </div>
  );
}
