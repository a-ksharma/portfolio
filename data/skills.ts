export interface Skill {
  name: string;
  percentage: number;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    skills: [
      { name: "Python", percentage: 95 },
      { name: "SQL", percentage: 85 }
    ]
  },
  {
    category: "ML/DL Stack",
    skills: [
      { name: "Scikit-Learn", percentage: 90 },
      { name: "Keras", percentage: 88 },
      { name: "TensorFlow", percentage: 85 },
      { name: "NumPy & SciPy", percentage: 90 },
      { name: "Pandas", percentage: 92 }
    ]
  },
  {
    category: "AI Systems & Tooling",
    skills: [
      { name: "Gemini", percentage: 92 },
      { name: "Groq LLM", percentage: 90 },
      { name: "LangChain", percentage: 88 },
      { name: "Model Context Protocol (MCP)", percentage: 95 },
      { name: "Multi-server MCP Client", percentage: 92 }
    ]
  },
  {
    category: "Backend & APIs",
    skills: [
      { name: "FastAPI", percentage: 90 },
      { name: "FastMCP", percentage: 92 },
      { name: "Supabase / PostgreSQL", percentage: 85 },
      { name: "Telegram Bot API", percentage: 88 },
      { name: "OAuth2 Auth Flow", percentage: 85 }
    ]
  },
  {
    category: "DevOps & Cloud",
    skills: [
      { name: "Docker", percentage: 85 },
      { name: "GCP (Cloud Run, Firestore)", percentage: 80 },
      { name: "Render Deployment", percentage: 85 },
      { name: "Cron & Health Monitoring", percentage: 88 }
    ]
  },
  {
    category: "Data Visualization",
    skills: [
      { name: "Streamlit", percentage: 90 },
      { name: "Matplotlib & Seaborn", percentage: 88 },
      { name: "Plotly", percentage: 85 },
      { name: "Tableau", percentage: 80 },
      { name: "Power BI", percentage: 75 }
    ]
  }
];
