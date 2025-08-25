export default function RootLoading() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading">
      <div className="h-6 w-40 animate-pulse rounded bg-slate-100" />
      <div className="h-40 w-full animate-pulse rounded bg-slate-100" />
    </div>
  );
}

