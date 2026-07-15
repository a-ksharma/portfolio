export interface Certificate {
  title: string;
  issuer: string;
  issueDate: string;
  verificationUrl: string;
}

export const certificates: Certificate[] = [
  {
    title: "Intro to MCP",
    issuer: "Anthropic",
    issueDate: "May 2026",
    verificationUrl: "https://verify.skilljar.com/c/o5z2sjtwit5o"
  },
  {
    title: "MCP Advanced Topics",
    issuer: "Anthropic",
    issueDate: "May 2026",
    verificationUrl: "https://verify.skilljar.com/c/otga27e2vjp3"
  },
  {
    title: "Python for Data Science",
    issuer: "IBM",
    issueDate: "Aug 2025",
    verificationUrl: "https://courses.cognitiveclass.ai/certificates/715d9b92061e420295e440408788357f"
  },
  {
    title: "Data Visualization Using Python",
    issuer: "IBM",
    issueDate: "Aug 2025",
    verificationUrl: "https://www.credly.com/badges/ac769bfc-0966-441b-b166-2560bc6f6176/linked_in_profile"
  }
];
