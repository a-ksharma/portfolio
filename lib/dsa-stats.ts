import { dsaConfig } from "@/content/dsa";

export interface LeetCodeStats {
  total: number;
  easy: number;
  medium: number;
  hard: number;
  source: "live" | "fallback";
  updatedAt?: string;
}

export interface DsaStatsPayload {
  leetcode: LeetCodeStats;
  lastCheckedAt: string;
  lastCheckedDisplay: string;
  cacheTtlSeconds: number;
}

const CACHE_TTL_MS = 60 * 60 * 1000;
const FETCH_TIMEOUT_MS = 8000;

let cachedEntry: { payload: DsaStatsPayload; expiresAt: number } | null = null;
let inFlightFetch: Promise<DsaStatsPayload> | null = null;

function formatCheckedTime(date: Date): string {
  return (
    new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(date) + " IST"
  );
}

interface LeetCodeGraphQLResponse {
  data?: {
    matchedUser?: {
      submitStatsGlobal?: {
        acSubmissionNum?: Array<{
          difficulty?: string;
          count?: number;
        }>;
      };
    } | null;
  };
}

async function fetchLeetCodeLive(): Promise<LeetCodeStats> {
  const query = `
    query getUserStats($username: String!) {
      matchedUser(username: $username) {
        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
    }
  `;

  const response = await fetch("https://leetcode.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": "Mozilla/5.0",
      Referer: "https://leetcode.com",
    },
    body: JSON.stringify({
      query,
      variables: { username: dsaConfig.usernames.leetcode },
    }),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`LeetCode HTTP ${response.status}`);
  }

  const json = (await response.json()) as LeetCodeGraphQLResponse;
  const rows = json.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum;
  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error("LeetCode stats missing");
  }

  const map = new Map<string, number>();
  for (const row of rows) {
    if (typeof row.difficulty === "string" && typeof row.count === "number") {
      map.set(row.difficulty, row.count);
    }
  }

  const total = map.get("All");
  const easy = map.get("Easy");
  const medium = map.get("Medium");
  const hard = map.get("Hard");

  if (
    typeof total !== "number" ||
    typeof easy !== "number" ||
    typeof medium !== "number" ||
    typeof hard !== "number" ||
    total <= 0
  ) {
    throw new Error("Invalid LeetCode breakdown");
  }

  return {
    total,
    easy,
    medium,
    hard,
    source: "live",
  };
}

async function buildFreshPayload(): Promise<DsaStatsPayload> {
  const now = new Date();
  let leetcode: LeetCodeStats;

  try {
    leetcode = await fetchLeetCodeLive();
  } catch {
    leetcode = {
      total: dsaConfig.leetcodeFallback.total,
      easy: dsaConfig.leetcodeFallback.easy,
      medium: dsaConfig.leetcodeFallback.medium,
      hard: dsaConfig.leetcodeFallback.hard,
      source: "fallback",
      updatedAt: dsaConfig.leetcodeFallback.updatedAt,
    };
  }

  return {
    leetcode,
    lastCheckedAt: now.toISOString(),
    lastCheckedDisplay: formatCheckedTime(now),
    cacheTtlSeconds: CACHE_TTL_MS / 1000,
  };
}

export async function getCachedDsaStats(): Promise<DsaStatsPayload> {
  const nowMs = Date.now();
  if (cachedEntry && nowMs < cachedEntry.expiresAt) {
    return cachedEntry.payload;
  }

  if (!inFlightFetch) {
    inFlightFetch = buildFreshPayload()
      .then((payload) => {
        cachedEntry = {
          payload,
          expiresAt: Date.now() + CACHE_TTL_MS,
        };
        return payload;
      })
      .finally(() => {
        inFlightFetch = null;
      });
  }

  return inFlightFetch;
}
