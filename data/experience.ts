export interface Experience {
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  bullets: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    role: "AI/ML Engineer",
    company: "GoRan AI",
    location: "Hamirpur, HP, India",
    startDate: "Jan 2026",
    endDate: "Present",
    technologies: ["Python", "python-telegram-bot", "Groq LLM", "OAuth2", "Supabase", "PostgreSQL", "Docker", "Render", "Streamlit"],
    bullets: [
      "Built and deployed a production-grade Telegram AI lead-qualification agent using Python, python-telegram-bot, webhooks, and Groq LLM.",
      "Developed a reliable LLM tool-calling pipeline integrated with Google Calendar and Gmail via OAuth2, incorporating robust exception fallbacks and human escalation triggers.",
      "Designed a 5-table relational schema on Supabase/PostgreSQL to track lead progression and interaction states.",
      "Managed a 2-service containerized deployment on Render with automated Docker builds, health checks, cron keepalive monitoring, and a 5-view operational Streamlit dashboard."
    ]
  },
  {
    role: "Data Analytics Intern (Virtual)",
    company: "Deloitte Australia (via Forage)",
    location: "Virtual",
    startDate: "Jan 2026",
    endDate: "Jan 2026",
    technologies: ["Python", "Pandas", "Scikit-Learn", "Tableau", "EDA"],
    bullets: [
      "Performed comprehensive Exploratory Data Analysis (EDA) and anomaly detection using Z-Score and IQR methods on a 5,000+ record forensic dataset.",
      "Conducted feature selection using Pearson and Spearman correlation analysis, narrowing down data dimensionality from 40+ to 8 key predictive variables.",
      "Designed interactive executive dashboards in Tableau, streamlining data visualization pipelines and reducing review cycles by 30%."
    ]
  }
];
