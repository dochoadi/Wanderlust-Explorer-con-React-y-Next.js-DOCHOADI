"use client";

import { useEffect, useRef } from "react";

// Mantiene un input no controlado al día con un valor externo (la URL).
// Mientras se escribe en él no se toca, para no perder letras.
export function useSyncedInput(value: string) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;

    const sync = () => {
      if (input !== document.activeElement) {
        input.value = value;
      }
    };

    sync();
    // Si el valor cambió mientras el campo tenía el foco, se copia al salir.
    input.addEventListener("blur", sync);
    return () => input.removeEventListener("blur", sync);
  }, [value]);

  return inputRef;
}
