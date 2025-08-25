import dynamic from "next/dynamic";
import QueryFilter from "@/features/filters/QueryFilter";
import SubscribeForm from "@/features/subscribe/SubscribeForm";
import { Suspense } from "react";

const ClientChart = dynamic(() => import("@/features/metrics/ClientChart"), { ssr: false, loading: () => (<div className="h-24 w-full animate-pulse rounded bg-slate-100" aria-busy="true" aria-label="Loading chart" />) });

export default function DemoPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">Demo</h1>
        <p className="text-sm text-slate-600">URL state, forms, and a dynamic client-only widget.</p>
      </header>
      <section className="space-y-3" aria-label="Filter">
        <h2 className="text-lg font-medium">Query Filter</h2>
        <QueryFilter />
      </section>
      <section className="space-y-3" aria-label="Subscribe">
        <h2 className="text-lg font-medium">Subscribe</h2>
        <SubscribeForm />
      </section>
      <section className="space-y-3" aria-label="Metrics">
        <h2 className="text-lg font-medium">Metrics</h2>
        <Suspense fallback={<div className="h-24 w-full animate-pulse rounded bg-slate-100" aria-busy="true" aria-label="Loading" /> }>
          <ClientChart />
        </Suspense>
      </section>
    </div>
  );
}

