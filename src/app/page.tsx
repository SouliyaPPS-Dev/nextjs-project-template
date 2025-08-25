import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <Image src="/next.svg" alt="Next.js logo" width={180} height={38} priority />
        <h1 className="text-2xl font-semibold">Next.js Starter</h1>
        <p className="text-sm text-slate-600">PWA, shadcn UI, Zod, RHF, next-safe-action, ky, and nuqs.</p>
        <div className="flex gap-3">
          <Button asChild>
            <Link href="/(demo)" aria-label="Open demo">Open Demo</Link>
          </Button>
          <a href="/manifest.webmanifest" className="text-sky-600 underline underline-offset-4" aria-label="View manifest">Manifest</a>
        </div>
      </header>
      <section className="grid gap-3">
        <h2 className="text-lg font-medium">Performance notes</h2>
        <ul className="list-disc pl-6 text-sm text-slate-600">
          <li>Server components by default; small client islands.</li>
          <li>Images optimized (WebP/AVIF) and lazy by default.</li>
          <li>Loading and error UI for routes.</li>
        </ul>
      </section>
    </div>
  );
}
