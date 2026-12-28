export interface Experience {
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  bullets: string[];
  stack: string[];
}

export const experiences: Experience[] = [
  {
    role: "AI/ML Engineer",
    company: "GoRan AI",
    location: "Hamirpur, HP, India",
    startDate: "Jan 2026",
    endDate: "Jul 2026",
    bullets: [
      "I built and shipped a Telegram bot (python-telegram-bot, webhooks, Groq) that chats with inbound leads and qualifies them on its own.",
      "It schedules meetings through Google Calendar and follows up over Gmail using OAuth2, with fallbacks and escalation when something goes wrong. I shipped it with Docker on Render.",
      "Every lead, conversation, booking and tool run is logged in a 5-table Supabase/PostgreSQL schema, and a 5-view Streamlit dashboard shows what needs attention.",
    ],
    stack: [
      "Python",
      "python-telegram-bot",
      "Groq LLM",
      "Supabase",
      "PostgreSQL",
      "Docker",
    ],
  },
];
