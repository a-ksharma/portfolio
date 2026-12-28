export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python","C++", "SQL"],
  },
  {
    category: "Mathematics",
    items: ["Linear Algebra", "Probability", "Statistics"],
  },
  {
    category: "ML & Deep Learning",
    items: ["Scikit-Learn", "Keras", "TensorFlow", "NumPy", "Pandas"],
  },
  {
    category: "Backend & Databases",
    items: [
      "FastAPI",
      "FastMCP",
      "PostgreSQL",
      "Supabase",
      "Neon",
    ],
  },
  {
    category: "AI Systems & Tooling",
    items: [
      "LLM(Groq, Open Router)",
      "LangChain",
      "Model Context Protocol (MCP)",
      "Multi-server MCP Client",
      "AI Agents",
      "Prompt Engineering",
    ],
  },
  {
    category: "Deployment & DevOps",
    items: [
      "Git & GitHub",
      "Docker",
      "AWS Amplify",
      "Google Cloud Platform (GCP)",
      "Render",
      "Vercel",
      "HuggingFace",
    ],
  },
];
