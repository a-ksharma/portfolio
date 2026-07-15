import { profile } from "@/data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-neutral-250 dark:border-neutral-800/80 bg-neutral-50 dark:bg-neutral-950 font-mono text-[11px] text-neutral-500 dark:text-neutral-450 select-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-1.5 text-center md:text-left">
          <p className="font-semibold text-neutral-700 dark:text-neutral-350">
            © {currentYear} {profile.name}.
          </p>
          <p className="text-neutral-400 dark:text-neutral-500 leading-normal">
            Built with Next.js 14+ (App Router) & Tailwind CSS. Deployed on Vercel.
          </p>
        </div>
        <div className="flex space-x-6">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-violet-600 dark:hover:text-cyan-400 transition-colors"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-violet-600 dark:hover:text-cyan-400 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-violet-600 dark:hover:text-cyan-400 transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
