import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/content/profile";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.siteName}'s portfolio website.`,
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-12 sm:px-6 sm:py-16">
      <div className="prose-measure space-y-8">
        <header className="space-y-2 border-b border-[var(--rule)] pb-6">
          <h1 className="text-3xl font-bold tracking-tight text-[var(--text)]">
            Privacy Policy
          </h1>
          <p className="text-sm text-[var(--muted)]">Last updated: December 29, 2026</p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--text)]">Overview</h2>
          <p className="text-base leading-relaxed text-[var(--muted)]">
            This website is the personal portfolio of {profile.name}. It is designed to collect as little data as possible.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--text)]">Contact and Personal Information</h2>
          <p className="text-base leading-relaxed text-[var(--muted)]">
            This site does not include a hosted contact form and does not collect or store messages on a web server. Clicking the email link opens your own email client to send a message directly to{" "}
            <a
              href={`mailto:${profile.email}`}
              className="text-[var(--accent)] underline underline-offset-4 hover:text-[var(--accent-hover)]"
            >
              {profile.email}
            </a>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--text)]">Cookies and Local Storage</h2>
          <p className="text-base leading-relaxed text-[var(--muted)]">
            This site does not set advertising or tracking cookies. If you switch between light and dark themes, your preference is stored only in your browser&apos;s local storage so the setting persists across visits on that device.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--text)]">Analytics, Hosting, and Live Stats</h2>
          <p className="text-base leading-relaxed text-[var(--muted)]">
            This site is hosted on Vercel and uses Vercel Web Analytics to understand aggregate page traffic (such as visited paths, referrers, country, and device or browser type). Vercel Web Analytics does not use cookies or store persistent cross-site tracking identifiers. Vercel may also process standard server connection metadata (such as IP address and user agent) as part of delivering the website and maintaining security.
          </p>
          <p className="text-base leading-relaxed text-[var(--muted)]">
            The DSA practice section calls a server endpoint on this site that fetches public problem counts from LeetCode and caches them on the server. Visitor personal data is not sent to third-party coding platforms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--text)]">External Links</h2>
          <p className="text-base leading-relaxed text-[var(--muted)]">
            Links to external sites such as GitHub, LinkedIn, LeetCode, TakeUForward, Codolio, and certificate verification portals are governed by the privacy policies of those respective services.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--text)]">Contact</h2>
          <p className="text-base leading-relaxed text-[var(--muted)]">
            If you have questions about this Privacy Policy, email{" "}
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
