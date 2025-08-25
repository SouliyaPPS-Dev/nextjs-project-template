"use client";
import { useQueryState } from "nuqs";
import { Input } from "@/components/ui/input";
import { useEffect } from "react";

export const QueryFilter = () => {
  const [q, setQ] = useQueryState("q", { defaultValue: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setQ(e.target.value);

  useEffect(() => {
    // Could debounce here if needed; nuqs supports startTransition under the hood
  }, [q]);

  return (
    <div className="w-full max-w-md">
      <label htmlFor="q" className="sr-only">Search query</label>
      <Input
        id="q"
        value={q}
        onChange={handleChange}
        placeholder="Type to search (syncs to URL)"
        aria-label="Search query"
      />
    </div>
  );
};

export default QueryFilter;

