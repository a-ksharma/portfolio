export interface ProfileLink {
  label: string;
  url: string;
  kind: "github" | "linkedin" | "other";
}

export interface Profile {
  name: string;
  headline: string;
  about: string;
  email: string;
  phone: string;
  showPhone: boolean;
  location: string;
  links: ProfileLink[];
  resumePath?: string;
  showResumeAction?: boolean;
}

export const profile: Profile = {
  name: "Ayush Kumar Sharma",
  headline:
    "I build the tools that let AI agents get real work done.",
  about:
    "Talking to an AI is easy; getting it to safely touch real-world systems is the fun part. I build the MCP servers, tool-calling agents, and backends that bridge that gap—usually with Python, FastMCP, PostgreSQL, and Docker. Currently studying Electrical Engineering at NIT Hamirpur and obsessed with keeping agents on a short leash when real money is involved.",
  email: "ayushrs028@gmail.com",
  phone: "+91 9454218561",
  showPhone: false,
  location: "Kanpur, U.P., India",
  links: [
    {
      label: "GitHub",
      url: "https://github.com/a-ksharma",
      kind: "github",
    },
    {
      label: "LinkedIn",
      url: "https://linkedin.com/in/ayush-ksharma",
      kind: "linkedin",
    },
  ],
  // Place your PDF at public/resume.pdf and set resumePath to "/resume.pdf".
  // Set showResumeAction to true only if you want a link rendered in the hero.
  resumePath: "/Resume.pdf",
  showResumeAction: true,
};