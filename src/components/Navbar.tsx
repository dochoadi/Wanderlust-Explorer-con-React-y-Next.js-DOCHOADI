"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/experiences", label: "Explorar" },
  { href: "/favorites", label: "Favoritos" },
  { href: "/profile", label: "Perfil" },
];

export function Navbar() {
  const pathname = usePathname();

  // "Explorar" sigue activo en /experiences/1; "Inicio" solo en "/".
  function isActive(href: string) {
    return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  }

  return (
    <header className="border-b border-line bg-surface">
      <nav
        aria-label="Principal"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 px-4 sm:px-6"
      >
        <Link
          href="/"
          className="flex min-h-12 items-center text-xl font-extrabold tracking-tight"
        >
          Wanderlust Explorer
        </Link>
        <ul className="flex gap-4 sm:gap-7">
          {links.map(({ href, label }) => {
            const active = isActive(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-12 min-w-11 items-center justify-center border-b-3 pt-0.5 font-medium ${
                    active
                      ? "border-accent text-accent"
                      : "border-transparent text-muted hover:text-foreground"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
