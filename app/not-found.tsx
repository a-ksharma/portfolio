import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-20 sm:px-6">
      <div className="prose-measure space-y-4">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text)]">
          Page not found
        </h1>
        <p className="text-base leading-relaxed text-[var(--muted)]">
          The page you requested does not exist or has moved.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex min-h-10 items-center justify-center rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
