import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
}

// Aspecto de botón principal, compartido por enlaces y botones
export const primaryButtonClasses =
  "inline-flex min-h-12 cursor-pointer items-center rounded-full bg-accent px-6 font-bold text-surface hover:bg-foreground";

// Un enlace con aspecto de botón
export function ButtonLink({ href, children }: ButtonLinkProps) {
  return (
    <Link href={href} className={primaryButtonClasses}>
      {children}
    </Link>
  );
}
