import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/content/profile";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and Conditions for ${siteConfig.siteName}'s portfolio website.`,
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-12 sm:px-6 sm:py-16">
      <div className="prose-measure space-y-8">
        <header className="space-y-2 border-b border-[var(--rule)] pb-6">
          <h1 className="text-3xl font-bold tracking-tight text-[var(--text)]">
            Terms and Conditions
          </h1>
          <p className="text-sm text-[var(--muted)]">Last updated: December 28, 2026</p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--text)]">Use of This Site</h2>
          <p className="text-base leading-relaxed text-[var(--muted)]">
            This website is provided for informational purposes to present the engineering projects, experience, education, and credentials of {profile.name}.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--text)]">Content and Code Repositories</h2>
          <p className="text-base leading-relaxed text-[var(--muted)]">
            Written content and visual materials on this site belong to {profile.name} unless noted otherwise. Open-source repositories linked from this site are governed by the license files included in each repository.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--text)]">External Links and Accuracy</h2>
          <p className="text-base leading-relaxed text-[var(--muted)]">
            This site links to external websites including GitHub, LinkedIn, and third-party certificate verification pages. {profile.name} is not responsible for the availability or content of external websites. Content on this site is provided as-is and may be updated or removed without notice.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--text)]">Contact</h2>
          <p className="text-base leading-relaxed text-[var(--muted)]">
            For questions regarding these terms, reach out at{" "}
            <a
              href={`mailto:${profile.email}`}
              className="text-[var(--accent)] underline underline-offset-4 hover:text-[var(--accent-hover)]"
            >
              {profile.email}
            </a>
            .
          </p>
        </section>

        <div className="border-t border-[var(--rule)] pt-6">
          <Link
            href="/"
            className="text-sm font-medium text-[var(--accent)] underline underline-offset-4 hover:text-[var(--accent-hover)]"
          >
            Back to portfolio
          </Link>
        </div>
      </div>
    </article>
  );
}
