"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { profile } from "@/content/profile";

function legacyCopyText(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export function Contact() {
  const [copiedState, setCopiedState] = useState<"idle" | "copied" | "failed">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const lastMessageRef = useRef("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    let ok = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(profile.email);
        ok = true;
      } else {
        ok = legacyCopyText(profile.email);
      }
    } catch {
      try {
        ok = legacyCopyText(profile.email);
      } catch {
        ok = false;
      }
    }

    let nextMessage = ok ? "Copied" : "Copy failed";
    if (nextMessage === lastMessageRef.current) {
      nextMessage += "\u00A0";
    }
    lastMessageRef.current = nextMessage;

    setCopiedState(ok ? "copied" : "failed");
    setStatusMessage(nextMessage);

    timerRef.current = setTimeout(() => {
      setCopiedState("idle");
      setStatusMessage("");
    }, 2000);
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--rule)] py-12 sm:py-16"
    >
      <div className="prose-measure space-y-6">
        <h2
          id="contact-heading"
          className="text-2xl font-bold tracking-tight text-[var(--text)]"
        >
          Contact
        </h2>

        <p className="text-base leading-relaxed text-[var(--muted)]">
          For internship roles, AI agent work, or MCP integrations, email is the fastest way to reach me.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email {profile.email}</span>
          </a>

          <span className="inline-flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Copy email address ${profile.email}`}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[var(--border-ui)] bg-[var(--bg)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              {copiedState === "copied" ? (
                <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>Copy email</span>
            </button>

            <span
              role="status"
              className={`text-sm font-medium text-[var(--muted)] transition-opacity ${
                statusMessage ? "opacity-100" : "opacity-0"
              }`}
            >
              {statusMessage}
            </span>
          </span>
        </div>

        <dl className="grid grid-cols-1 gap-4 border-t border-[var(--rule)] pt-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-[var(--text)]">Location</dt>
            <dd className="text-[var(--muted)]">{profile.location}</dd>
          </div>

          {profile.showPhone && profile.phone.trim() !== "" && (
            <div>
              <dt className="font-semibold text-[var(--text)]">Phone</dt>
              <dd>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="text-[var(--muted)] underline underline-offset-4 hover:text-[var(--text)]"
                >
                  {profile.phone}
                </a>
              </dd>
            </div>
          )}

          <div>
            <dt className="font-semibold text-[var(--text)]">Profiles</dt>
            <dd className="flex flex-wrap gap-x-4 gap-y-1 text-[var(--muted)]">
              {profile.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-[var(--text)]"
                >
                  {link.label}
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
