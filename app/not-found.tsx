import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-neutral-950 px-4 select-none">
      <div className="text-center space-y-6">
        <h1 className="text-8xl font-extrabold font-mono text-neutral-200 dark:text-neutral-800 tracking-widest animate-pulse">
          404
        </h1>
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-250">
            System Routing Error
          </h2>
          <p className="text-sm text-neutral-450 dark:text-neutral-500 font-mono">
            Requested endpoint could not be resolved by local routing table.
          </p>
        </div>
        <Link
          href="/"
          className="inline-block px-6 py-2.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-100 dark:text-neutral-950 text-sm font-semibold transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
