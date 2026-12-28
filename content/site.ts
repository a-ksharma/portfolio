export interface SiteConfig {
  siteUrl: string;
  siteName: string;
  title: string;
  description: string;
  locale: string;
  analyticsEnabled: boolean;
}

export const siteConfig: SiteConfig = {
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-aksharma.vercel.app").replace(/\/+$/, ""),
  siteName: "Ayush Kumar Sharma",
  title: "Ayush Kumar Sharma",
  description:
    "Portfolio of Ayush Kumar Sharma, student at NIT Hamirpur building AI agents and MCP servers in Python.",
  locale: "en_IN",
  analyticsEnabled: true,
};
