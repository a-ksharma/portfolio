"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/content/profile";

const navItems = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "DSA", href: "/#dsa" },
  { label: "Skills", href: "/#skills" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b border-[var(--rule)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-9 shrink-0 items-center font-[family-name:var(--font-heading)] text-base font-semibold tracking-tight text-[var(--text)] no-underline hover:text-[var(--accent)]"
        >
          {profile.name}
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-2 sm:gap-3">
          <ul className="hidden items-center gap-3 md:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-9 items-center px-1 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <ThemeToggle />

          <button
            type="button"
            className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-md border border-[var(--border-ui)] bg-[var(--bg)] p-2 text-[var(--text)] hover:bg-[var(--bg-subtle)] md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-primary-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>

      {menuOpen && (
        <div
          id="mobile-primary-menu"
          className="border-t border-[var(--rule)] bg-[var(--bg)] px-5 py-3 md:hidden sm:px-6"
        >
          <ul className="mx-auto flex max-w-3xl flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-md px-2 py-2 text-sm font-medium text-[var(--muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
