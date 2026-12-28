export interface Project {
  title: string;
  slug: string;
  summary: string;
  whatIBuilt: string[];
  stack: string[];
  repoUrl1: string;
  repoUrl2?: string;
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
  featured: boolean;
  order: number;
}

export const projects: Project[] = [
  {
    title: "Twiggy Genie",
    slug: "twiggy-genie",
    summary:
      "Order food by asking an AI assistant.",
    whatIBuilt: [
      "I built the commerce backend, a remote MCP server and a web agent over 120 restaurants and 3,000 dishes, so MCP-compatible assistants can order from it.",
      "Guardrails check allergens, diet, prompt injection and order confirmation. One automated eval run passed 23 of 25 cases (92%) with 0 violations.",
      "If the model fails, fallbacks and a degraded mode take over. 9 test files cover this along with the MCP server, the agent and Hinglish.",
    ],
    stack: ["Python", "MCP", "Groq", "PostgreSQL (Neon)", "Vercel"],
    repoUrl1: "https://github.com/a-ksharma/twiggy-genie",
    repoUrl2: "",
    liveUrl: "https://twiggy-genie-aks.vercel.app/",
    image: "/projects/twiggy-genie.png",
    featured: true,
    order: 1,
  },
  {
    title: "LedgerFlow + Grid Pulse",
    slug: "ledgerflow_gridpulse",
    summary:
      "Track expenses by chatting instead of filling in forms.",
    whatIBuilt: [
      "LedgerFlow is an MCP server with 10 expense tools that AI agents can call directly. OAuth and per-user Firestore isolation keep each person's records separate.",
      "Grid Pulse is the chat client. It uses Groq and LangChain's MultiServerMCPClient to work with several MCP servers, so you log and query expenses in plain language.",
      "Replies stream in Chainlit and you can watch each tool call as it happens. The server, client and dashboard run in Docker.",
    ],
    stack: ["Python", "MCP", "LangChain", "Groq", "Firestore"],
    repoUrl1: "https://github.com/a-ksharma/LedgerFlow",
    repoUrl2: "https://github.com/a-ksharma/grid-pulse",
    liveUrl: "https://grid-pulse-zuoy.onrender.com/",
    image: "/projects/grid-pulse.png",
    featured: true,
    order: 2,
  },
  {
    title: "Vendr",
    slug: "vendr",
    summary:
      "A store that AI buyer agents can shop from, within limits the merchant sets.",
    whatIBuilt: [
      "I built it for the Razorpay /buildathon. Agents browse 3 merchants and 21 products, check live stock and check out, with payments verified using HMAC SHA256.",
      "Spending limits, discount caps, stock checks and idempotency keys keep orders in bounds. A multi-tenant PostgreSQL schema keeps a JSONB audit trail of every agent decision.",
      "I tested 6 scenarios, from a normal order to guardrail edge cases, and built a Streamlit dashboard for the catalog, orders and audit logs.",
    ],
    stack: ["Python", "MCP", "PostgreSQL (Supabase)", "Streamlit"],
    repoUrl1: "https://github.com/a-ksharma/vendr",
    repoUrl2: "",
    liveUrl: "https://agentic-commerce-dashboard.streamlit.app/",
    image: "/projects/vendr.png",
    featured: true,
    order: 3,
  },
  {
    title: "Comparative System Identification",
    slug: "sysid-compare",
    summary:
      "Can a neural network learn how a physical system behaves as well as classical methods can?",
    whatIBuilt: [
      "I simulated three physical systems: a DC motor, a mass-spring-damper and an RC low-pass filter.",
      "I identified each from input-output data using ARX and Prony's method, then compared them with a Neural ODE.",
      "A FastAPI service serves the models, and a Streamlit dashboard lets you simulate inputs and compare impulse response, frequency response and robustness.",
    ],
    stack: ["Python", "Neural ODE", "FastAPI", "Streamlit", "Render"],
    repoUrl1: "https://github.com/a-ksharma/sysid-compare",
    repoUrl2: "",
    liveUrl: "https://sysid-compare-dashboard.streamlit.app/",
    image: "/projects/sysid-compare.png",
    featured: false,
    order: 4,
  },
];