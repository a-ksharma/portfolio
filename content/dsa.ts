export const LEETCODE = "aksharma028";
export const TUF = "aksharma028";
export const CODOLIO = "a-ksharma";

export interface LeetCodeFallback {
  total: number;
  easy: number;
  medium: number;
  hard: number;
  updatedAt: string;
}

export interface DsaConfig {
  usernames: {
    leetcode: string;
    tuf: string;
    codolio: string;
  };
  links: {
    leetcode: string;
    tuf: string;
    codolio: string;
    getLeetRepo: string;
  };
  leetcodeFallback: LeetCodeFallback;
}

export const dsaConfig: DsaConfig = {
  usernames: {
    leetcode: LEETCODE,
    tuf: TUF,
    codolio: CODOLIO,
  },
  links: {
    leetcode: `https://leetcode.com/u/${LEETCODE}/`,
    tuf: `https://takeuforward.org/profile/${TUF}`,
    codolio: `https://codolio.com/profile/${CODOLIO}`,
    getLeetRepo: "https://github.com/a-ksharma/data-structures-and-algorithms",
  },
  leetcodeFallback: {
    total: 7,
    easy: 5,
    medium: 2,
    hard: 0,
    updatedAt: "Dec 29, 2026",
  },
};
