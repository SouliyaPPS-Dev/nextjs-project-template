"use client";
import { useEffect, useRef } from "react";

export const ClientChart = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    ref.current.innerText = "[Chart placeholder: rendered on client]";
  }, []);
  return <div ref={ref} className="rounded-md border border-slate-200 p-4 text-xs text-slate-600" />;
};

export default ClientChart;

