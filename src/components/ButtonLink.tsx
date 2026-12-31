import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
}

// Un enlace con aspecto de botón
export function ButtonLink({ href, children }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-bold text-surface hover:bg-foreground"
    >
      {children}
    </Link>
  );
}
