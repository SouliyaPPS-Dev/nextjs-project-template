"use client";
export default function RootError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div role="alert" className="space-y-4">
      <h2 className="text-lg font-semibold">Something went wrong</h2>
      <p className="text-sm text-slate-600">{error.message}</p>
      <button onClick={() => reset()} className="rounded bg-sky-600 px-3 py-2 text-sm text-white">Try again</button>
    </div>
  );
}

