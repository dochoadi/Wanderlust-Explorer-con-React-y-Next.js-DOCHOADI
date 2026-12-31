"use client";

import { useSyncedInput } from "@/hooks/useSyncedInput";
import { MAX_FILTER_LENGTH } from "@/lib/filterExperiences";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const inputRef = useSyncedInput(value);

  return (
    <div className="relative">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-accent"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.5 15.5 5 5" />
      </svg>
      <input
        ref={inputRef}
        type="search"
        maxLength={MAX_FILTER_LENGTH}
        defaultValue={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Buscar por título"
        placeholder="Buscar por título"
        className="h-12 w-full rounded-full border border-muted bg-surface pr-4 pl-12 placeholder:text-muted"
      />
    </div>
  );
}
