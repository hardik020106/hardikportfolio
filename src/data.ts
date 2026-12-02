export const LINKS = {
  email: "hardiksikka02@gmail.com",
  github: "https://github.com/hardik020106",
  linkedin: "https://www.linkedin.com/in/hardiksikka",
  resume: "/resume.pdf",
};
const gh = (r: string) => `https://github.com/hardik020106/${r}`;

export const projects = [
  { n: "01", title: "AI Blog Writing Agent", repo: gh("ai-blog-writing-agent"),
    desc: "An autonomous multi-agent system that researches topics, creates outlines, drafts articles and performs SEO refinement.",
    problem: "Producing a researched, structured, search-optimised article by hand is slow and repetitive.",
    steps: ["Topic research agent", "Outline generation", "Section-wise writing", "Refinement + SEO pass", "Streamlit UI over a FastAPI backend"],
    stack: ["Python", "LangChain", "Claude / Gemini API", "FastAPI", "Streamlit"] },
  { n: "02", title: "Advanced HR Policy RAG Assistant", repo: gh("HR-Policy-RAG-Assistant"),
    desc: "A document-grounded HR policy assistant with retrieval-based question answering, guardrails, model gateway integration and tracing/evaluation.",
    problem: "Policy questions need answers grounded in the handbook itself, not guesses from a general model.",
    steps: ["Ingest and chunk the handbook", "Jina embeddings into Qdrant", "Agent retrieves top-k passages", "Guardrails + Portkey gateway", "Traces and evals in LangSmith"],
    stack: ["Python", "LangChain", "Qdrant", "Jina Embeddings", "Portkey", "LangSmith", "Streamlit"] },
  { n: "03", title: "RAG-Based PDF Chat System", repo: gh("RAG-PROJECT"),
    desc: "A document question-answering application using PDF ingestion, recursive text splitting, embeddings, vector search and MMR retrieval.",
    problem: "Long PDFs are hard to search; answers should come from the document, with relevant and diverse context.",
    steps: ["PyPDFLoader ingestion", "Recursive splitting, 1,000 / 200 overlap", "gemini-embedding-001 into ChromaDB", "MMR retrieval", "Gemini 2.5 Flash Lite, multi-turn"],
    stack: ["Python", "LangChain", "ChromaDB", "Hugging Face", "Gemini", "Streamlit"] },
  { n: "04", title: "House Price Prediction API", repo: gh("House-Prediction-API"),
    desc: "A machine learning prediction system exposed through a REST API.",
    problem: "A trained model only becomes useful once other software can call it reliably.",
    steps: ["Imputation + feature scaling", "Train and evaluate regressors", "Shared train/inference pipeline", "FastAPI + Pydantic endpoints", "Docker container"],
    stack: ["Python", "Scikit-learn", "FastAPI", "Docker"] },
];

export const expertise = [
  ["Machine Learning", "Model development, feature engineering, data preprocessing and predictive modelling."],
  ["Generative AI", "LLMs, prompt engineering, embeddings and AI-powered applications."],
  ["Agentic Systems", "LangChain, LangGraph, tool calling, workflows and autonomous agents."],
  ["RAG Systems", "Document processing, vector databases, retrieval strategies and grounded generation."],
  ["AI Engineering", "FastAPI, REST APIs, Docker, deployment and backend architecture."],
  ["LLMOps", "Tracing, monitoring, evaluation and model gateway integration."],
];

export const stack: [string, string[]][] = [
  ["Languages & APIs", ["Python", "SQL", "FastAPI", "REST APIs", "Pydantic"]],
  ["AI & Agents", ["LangChain", "LangGraph", "MCP", "Function Calling"]],
  ["LLM & RAG", ["Gemini API", "Claude API", "ChromaDB", "Hugging Face", "Qdrant"]],
  ["ML & Deep Learning", ["Scikit-learn", "TensorFlow", "PyTorch"]],
  ["DevOps & Tools", ["Docker", "Git", "GitHub", "Streamlit"]],
];

export const certs = [
  ["2025", "Applied Machine Learning in Python", "University of Michigan (Coursera)"],
  ["2025", "Generative AI", "NPTEL, IIT"],
  ["2024", "Generative AI Masterclass (3-Day)", "Outskill AI"],
];
