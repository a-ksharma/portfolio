import { ArrowUpRight } from "lucide-react";
import { certifications } from "@/content/certifications";
import { hasNonEmptyUrl } from "@/lib/public-assets";

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-t border-[var(--rule)] py-12 sm:py-16"
    >
      <div className="space-y-8">
        <h2
          id="certifications-heading"
          className="text-2xl font-bold tracking-tight text-[var(--text)]"
        >
          Certifications
        </h2>

        <ul className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
          {certifications.map((cert) => {
            const hasUrl = hasNonEmptyUrl(cert.verificationUrl);
            return (
              <li
                key={`${cert.title}-${cert.issuer}`}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <div>
                  <p className="text-base font-semibold text-[var(--text)]">
                    {cert.title}
                  </p>
                  <p className="text-sm text-[var(--muted)]">
                    {cert.issuer} &middot; {cert.issueDate}
                  </p>
                </div>

                {hasUrl && cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-8 items-center gap-1 text-sm font-medium text-[var(--accent)] underline decoration-[var(--accent)] underline-offset-4 hover:text-[var(--accent-hover)] sm:shrink-0"
                    aria-label={`Verify ${cert.title} certificate`}
                  >
                    <span>Verify</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
