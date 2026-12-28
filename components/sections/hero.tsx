import { ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/content/profile";
import { publicAssetExists } from "@/lib/public-assets";

export function Hero() {
  const canShowResume =
    Boolean(profile.showResumeAction) &&
    Boolean(profile.resumePath) &&
    publicAssetExists(profile.resumePath);

  return (
    <section aria-labelledby="hero-heading" className="py-12 sm:py-16">
      <div className="prose-measure space-y-5">
        <h1
          id="hero-heading"
          className="text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl"
        >
          {profile.name}
        </h1>

        <p className="text-lg leading-relaxed text-[var(--text)] sm:text-xl">
          {profile.headline}
        </p>

        {profile.about.trim() !== "" && (
          <p className="text-base leading-relaxed text-[var(--muted)]">
            {profile.about}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="#projects"
            className="inline-flex min-h-10 items-center justify-center rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            See projects
          </a>

          {canShowResume && profile.resumePath && (
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md border border-[var(--border-ui)] bg-[var(--bg)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              <span>View resume</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>

        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm text-[var(--muted)]">
          {profile.links.map((link) => (
            <li key={link.url}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-8 items-center gap-1.5 font-medium text-[var(--text)] underline decoration-[var(--rule)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
              >
                {link.kind === "github" && (
                  <GithubIcon className="h-4 w-4" aria-hidden="true" />
                )}
                {link.kind === "linkedin" && (
                  <LinkedinIcon className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{link.label}</span>
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-8 items-center gap-1.5 font-medium text-[var(--text)] underline decoration-[var(--rule)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{profile.email}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
