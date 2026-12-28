"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import { dsaConfig } from "@/content/dsa";
import type { DsaStatsPayload } from "@/lib/dsa-stats";

function buildFallbackPayload(): DsaStatsPayload {
  return {
    leetcode: {
      total: dsaConfig.leetcodeFallback.total,
      easy: dsaConfig.leetcodeFallback.easy,
      medium: dsaConfig.leetcodeFallback.medium,
      hard: dsaConfig.leetcodeFallback.hard,
      source: "fallback",
      updatedAt: dsaConfig.leetcodeFallback.updatedAt,
    },
    lastCheckedAt: "",
    lastCheckedDisplay: "",
    cacheTtlSeconds: 3600,
  };
}

export function DsaPractice() {
  const [stats, setStats] = useState<DsaStatsPayload>(() => buildFallbackPayload());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [statusNote, setStatusNote] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function fetchInitial() {
      try {
        const response = await fetch("/api/dsa-stats", { method: "GET" });
        if (!response.ok) return;
        const data = (await response.json()) as DsaStatsPayload;
        if (!cancelled) {
          setStats(data);
        }
      } catch {
        // Keep manual fallback snapshot with Updated date when offline or failing
      }
    }

    void fetchInitial();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    setStatusNote("");

    try {
      const response = await fetch("/api/dsa-stats", { method: "GET" });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = (await response.json()) as DsaStatsPayload;
      setStats(data);
      setStatusNote("Stats checked against server cache.");
    } catch {
      setStats((prev) => ({
        ...prev,
        leetcode: {
          total: dsaConfig.leetcodeFallback.total,
          easy: dsaConfig.leetcodeFallback.easy,
          medium: dsaConfig.leetcodeFallback.medium,
          hard: dsaConfig.leetcodeFallback.hard,
          source: "fallback",
          updatedAt: dsaConfig.leetcodeFallback.updatedAt,
        },
      }));
      setStatusNote("Could not reach server; showing saved snapshot.");
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  const { leetcode } = stats;
  const totalCount = leetcode.total > 0 ? leetcode.total : 1;
  const easyWidth = (leetcode.easy / totalCount) * 100;
  const mediumWidth = (leetcode.medium / totalCount) * 100;
  const hardWidth = (leetcode.hard / totalCount) * 100;

  return (
    <section
      id="dsa"
      aria-labelledby="dsa-heading"
      className="border-t border-[var(--rule)] py-12 sm:py-16"
    >
      <div className="prose-measure space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2
            id="dsa-heading"
            className="text-2xl font-bold tracking-tight text-[var(--text)]"
          >
            DSA practice
          </h2>

          <button
            type="button"
            onClick={() => void handleRefresh()}
            disabled={isRefreshing}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-[var(--border-ui)] bg-[var(--bg)] px-3 py-1.5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)] disabled:opacity-60"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isRefreshing ? "Checking..." : "Refresh"}</span>
          </button>
        </div>

        <div className="space-y-6">
          <div className="space-y-3 border-b border-[var(--rule)] pb-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold text-[var(--text)]">
                LeetCode
              </h3>
              {leetcode.source === "fallback" && leetcode.updatedAt && (
                <span className="text-xs text-[var(--muted)]">
                  Updated {leetcode.updatedAt}
                </span>
              )}
            </div>

            <p className="text-base text-[var(--text)]">
              <span className="font-semibold">{leetcode.total}</span> solved
              <span className="text-[var(--muted)]">
                {" "}
                ({leetcode.easy} Easy, {leetcode.medium} Medium, {leetcode.hard} Hard)
              </span>
            </p>

            <div
              role="img"
              aria-label={`LeetCode solved breakdown: ${leetcode.easy} Easy, ${leetcode.medium} Medium, ${leetcode.hard} Hard out of ${leetcode.total} total`}
              className="flex h-2.5 w-full overflow-hidden rounded border border-[var(--rule)] bg-[var(--bg-subtle)]"
            >
              {leetcode.easy > 0 && (
                <div
                  style={{ width: `${easyWidth}%` }}
                  className="h-full bg-[var(--accent)]"
                />
              )}
              {leetcode.medium > 0 && (
                <div
                  style={{ width: `${mediumWidth}%` }}
                  className="h-full bg-[var(--muted)]"
                />
              )}
              {leetcode.hard > 0 && (
                <div
                  style={{ width: `${hardWidth}%` }}
                  className="h-full bg-[var(--text)]"
                />
              )}
            </div>

            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-[var(--muted)]">
              <li className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-sm bg-[var(--accent)]"
                />
                <span>Easy: {leetcode.easy}</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-sm bg-[var(--muted)]"
                />
                <span>Medium: {leetcode.medium}</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-sm bg-[var(--text)]"
                />
                <span>Hard: {leetcode.hard}</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <ul
              aria-label="DSA profiles and solutions repository"
              className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium"
            >
              <li>
                <a
                  href={dsaConfig.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-1 text-[var(--accent)] underline decoration-[var(--accent)] underline-offset-4 hover:text-[var(--accent-hover)]"
                >
                  <span>LeetCode</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={dsaConfig.links.tuf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-1 text-[var(--accent)] underline decoration-[var(--accent)] underline-offset-4 hover:text-[var(--accent-hover)]"
                >
                  <span>TakeUForward</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={dsaConfig.links.codolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-1 text-[var(--accent)] underline decoration-[var(--accent)] underline-offset-4 hover:text-[var(--accent-hover)]"
                >
                  <span>Codolio</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={dsaConfig.links.getLeetRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-1 text-[var(--accent)] underline decoration-[var(--accent)] underline-offset-4 hover:text-[var(--accent-hover)]"
                >
                  <span>GetLeet solutions</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>

            <p className="text-xs text-[var(--muted)]">
              {stats.lastCheckedDisplay
                ? `Last checked ${stats.lastCheckedDisplay}. `
                : ""}
              Data is cached on the server and can be up to 1 hour old.
            </p>

            <p role="status" className="min-h-4 text-xs text-[var(--muted)]">
              {statusNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
