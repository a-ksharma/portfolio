export interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  bullets: string[];
}

export const projects: Project[] = [
  {
    title: "Grid Pulse – AI Chatbot",
    description: "An intelligent chatbot system utilizing multi-server Model Context Protocol (MCP) clients for real-time tool orchestration and dynamic task execution.",
    technologies: ["Python", "LangChain", "Gemini", "Multi-Server MCP", "Chainlit", "Docker", "Render"],
    githubUrl: "https://github.com/a-ksharma/grid-pulse",
    bullets: [
      "Orchestrated multi-server Model Context Protocol (MCP) clients dynamically directing queries to specialized sub-servers.",
      "Integrated Gemini tool selection logic for automated tool invocation based on user intent.",
      "Built interactive user interface using Chainlit, containerized with Docker and deployed on Render."
    ]
  },
  {
    title: "Ledger Flow – MCP Server",
    description: "A fast, secure Model Context Protocol server that facilitates financial transaction tracking and database isolation with OAuth verification.",
    technologies: ["Python", "FastMCP", "GCP Cloud Run", "Firestore", "Docker", "OAuth2"],
    githubUrl: "https://github.com/a-ksharma/LedgerFlow",
    bullets: [
      "Developed a custom MCP server utilizing FastMCP, containerized with Docker and hosted on GCP Cloud Run.",
      "Implemented secure OAuth-based authentication providing per-user Firestore database isolation.",
      "Optimized query responsiveness to sustain sub-40ms execution times across 3 core FastMCP database tools."
    ]
  },
  {
    title: "Deep Learning Fundamentals",
    description: "A repository demonstrating core neural network implementations, focusing on training stability and generalization accuracy.",
    technologies: ["Python", "Keras", "TensorFlow", "NumPy"],
    githubUrl: "https://github.com/a-ksharma/MNIST",
    bullets: [
      "Designed and trained Fully Connected Networks (FCNs) achieving 98%+ validation accuracy on standard benchmark datasets.",
      "Implemented custom regularization techniques, batch normalization, and early stopping callbacks.",
      "Analyzed loss curve behaviors to optimize model generalization and mitigate over-fitting."
    ]
  },
  {
    title: "Pincode Data Collector",
    description: "A data pipeline and API service that extracts, structures, and serves geographical data, publishing to public data platforms.",
    technologies: ["Python", "SQL", "FastAPI", "Scikit-Learn", "Pandas"],
    githubUrl: "https://github.com/a-ksharma/pincode-data-collector",
    bullets: [
      "Built a data extraction and cleaning pipeline leveraging Pandas and SQL databases to structure pin code metrics.",
      "Published a curated forensic-geographical dataset on Kaggle, receiving 50+ downloads.",
      "Exposed REST APIs via FastAPI to serve location-lookup details based on pin codes."
    ]
  }
];
