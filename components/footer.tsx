import Link from "next/link";
import { profile } from "@/content/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--rule)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 px-5 py-8 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          &copy; {year} {profile.name}
        </p>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {profile.links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-6 items-center underline-offset-4 hover:text-[var(--text)] hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-6 items-center underline-offset-4 hover:text-[var(--text)] hover:underline"
              >
                Email
              </a>
            </li>
            <li>
              <Link
                href="/privacy"
                className="inline-flex min-h-6 items-center underline-offset-4 hover:text-[var(--text)] hover:underline"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="inline-flex min-h-6 items-center underline-offset-4 hover:text-[var(--text)] hover:underline"
              >
                Terms
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
