"use client";

import { useEffect, useRef } from "react";

// Mantiene un input no controlado al día con un valor externo (la URL).
// Mientras se escribe en él no se toca, para no perder letras.
export function useSyncedInput(value: string) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const input = inputRef.current;
    if (input && input !== document.activeElement) {
      input.value = value;
    }
  }, [value]);

  return inputRef;
}
