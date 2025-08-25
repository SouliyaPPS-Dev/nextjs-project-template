import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">404 - Page not found</h1>
      <p className="text-sm text-slate-600">The page you are looking for does not exist.</p>
      <Link href="/" className="text-sky-600 underline underline-offset-4" aria-label="Go home">Go home</Link>
    </div>
  );
}

