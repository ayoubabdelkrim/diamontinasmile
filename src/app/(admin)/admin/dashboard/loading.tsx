/** Shown while the dashboard's server render is in flight. */
export default function AdminDashboardLoading() {
  return (
    <div className="flex min-h-dvh flex-col">
      <div className="h-[65px] border-b border-line-dark bg-charcoal-800" />

      <div className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <div aria-hidden className="h-9 w-56 rounded-sm bg-charcoal-800" />

        <div className="mt-8 flex flex-col gap-3" aria-hidden>
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="h-16 rounded-md border border-line-dark bg-charcoal-800" />
          ))}
        </div>

        <p className="sr-only" role="status">
          Chargement des rendez-vous…
        </p>
      </div>
    </div>
  );
}
