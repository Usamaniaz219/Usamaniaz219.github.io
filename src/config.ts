export const siteConfig = {
  name: "Usama Ahmad",
  title: "AI/ML Engineer",
  description:
    "Portfolio of Usama Ahmad, AI/ML Engineer building production-ready AI systems with LLMs, computer vision and cloud-native MLOps.",
  accentColor: "#1d4ed8",
  social: {
    email: "ahmadusama34@gmail.com",
    linkedin: "https://linkedin.com/in/usama-ahmad-85b509136",
    github: "https://github.com/Usamaniaz219",
  },
  aboutMe:
    "I'm an AI/ML Engineer with 4+ years of experience building production-ready AI systems using LLMs, computer vision and cloud-native MLOps. I design Agentic AI and RAG applications with LangChain and LangGraph, ship scalable FastAPI microservices on Docker and Kubernetes, and run high-throughput inference on NVIDIA Triton, most recently cutting inference costs by 15× while improving throughput by 10×. I hold an M.S. in Electrical Engineering with an AI specialization, where I researched unpaired visible-to-thermal facial image translation.",
  skills: [
    "Python",
    "TypeScript",
    "PyTorch",
    "TensorFlow",
    "OpenCV",
    "LangChain",
    "LangGraph",
    "MCP",
    "FastAPI",
    "RAG",
    "Agentic AI",
    "Docker",
    "Kubernetes",
    "NVIDIA Triton",
    "AWS",
    "Azure",
    "MLflow",
    "Ray",
    "Grafana",
    "PostgreSQL",
    "Redis",
    "Milvus",
    "Pinecone",
    "n8n",
  ],
  projects: [
    {
      name: "Cloud Native AI Inference Platform",
      image: "/projects/inference-platform.svg",
      imageMobile: "/projects/inference-platform-mobile.svg",
      description:
        "Kubernetes and NVIDIA Triton based inference platform with automated CI/CD, improving deployment speed and reducing infrastructure costs.",
      skills: ["Kubernetes", "NVIDIA Triton", "Docker", "CI/CD", "MLOps"],
    },
    {
      name: "Zoning Ordinance Intelligence System",
      image: "/projects/zoning-intelligence.svg",
      imageMobile: "/projects/zoning-intelligence-mobile.svg",
      description:
        "AI-powered RAG system that extracts and structures zoning regulations from HTML, PDF and Word documents using OCR and multimodal understanding.",
      link: "https://www.zoneomics.com/bassett",
      skills: ["Python", "OCR", "Docling", "OpenCV", "LLMs", "RAG", "FastAPI"],
    },
    {
      name: "CompAssureEngine (Compliance Assurance Engine)",
      image: "/projects/compassure-engine.svg",
      imageMobile: "/projects/compassure-engine-mobile.svg",
      description:
        "Agentic RAG platform that audits video advertisements against brand and regulatory rules, orchestrated as a LangGraph DAG: Azure Video Indexer extracts transcripts and on-screen text, Azure AI Search retrieves the relevant rules, and Azure OpenAI judges each violation.",
      link: "https://github.com/Usamaniaz219/CompAssureEngine",
      skills: ["LangGraph", "Azure Video Indexer", "Azure AI Search", "Azure OpenAI", "FastAPI"],
    },
    {
      name: "Grounded Doc Chat",
      image: "/projects/grounded-doc-chat.svg",
      imageMobile: "/projects/grounded-doc-chat-mobile.svg",
      description:
        "Chat with your own documents and get answers grounded only in what you uploaded. Docling parses PDFs, Word and slides with layout and tables, chunks are indexed in Milvus per user session, and answers come from MMR retrieval, cross-encoder reranking and Gemini, with NeMo Guardrails screening every input and output. Tested and containerized, with CI/CD to AWS ECS.",
      link: "https://github.com/Usamaniaz219/grounded-doc-chat",
      skills: ["Python", "FastAPI", "LangChain", "Docling", "Milvus", "NeMo Guardrails", "Docker", "AWS ECS"],
    },
    {
      name: "Domain-Specific Semantic RAG System",
      image: "/projects/semantic-rag.svg",
      imageMobile: "/projects/semantic-rag-mobile.svg",
      description:
        "RAG API for legal, medical and financial documents with query transformation, semantic routing, hybrid retrieval (dense embeddings + BM25 fused with RRF) and cross-encoder reranking, answering with Gemini or OpenAI.",
      link: "https://github.com/Usamaniaz219/domain-specific-semantic-rag",
      skills: ["Python", "RAG", "Hybrid Search", "BM25", "ChromaDB", "Reranking", "FastAPI"],
    },
    {
      name: "AI News Collector",
      image: "/projects/ai-news-collector.svg",
      imageMobile: "/projects/ai-news-collector-mobile.svg",
      description:
        "Multi-agent pipeline that scrapes AI news from YouTube, Anthropic and OpenAI, summarizes each item with an LLM, ranks it against a user profile and emails a personalized daily digest. Supports OpenAI, Gemini and DeepSeek, with results stored in PostgreSQL.",
      link: "https://github.com/Usamaniaz219/ai_news_collector",
      skills: ["Python", "LLM Agents", "Web Scraping", "PostgreSQL", "SQLAlchemy", "Docker"],
    },
    {
      name: "Dino2Vision",
      description:
        "Framework for fine-tuning DINOv2 vision transformers for image classification and semantic segmentation, with linear, partial and full fine-tuning and W&B, TensorBoard or MLflow tracking.",
      link: "https://github.com/Usamaniaz219/Dino2Vision",
      skills: ["PyTorch", "DINOv2", "Computer Vision", "Segmentation"],
    },
    {
      name: "Virtual Try-On AI Application",
      description:
        "Full-stack app that swaps a garment in a person photo: GroundingDINO and SAM segment the clothing from a text prompt, and a ComfyUI workflow composites the new garment. Next.js UI with a FastAPI backend.",
      link: "https://github.com/Usamaniaz219/virtual-tryon_project",
      skills: ["Next.js", "FastAPI", "ComfyUI", "SAM", "GroundingDINO"],
    },
    {
      name: "Autonomous Document Processing Agent",
      description:
        "Agent that watches directories for new documents, classifies and processes them, and files results into an Obsidian vault with human-in-the-loop approval.",
      link: "https://github.com/Usamaniaz219/digital_employ_agent",
      skills: ["Python", "Agentic AI", "Human-in-the-loop"],
    },
    {
      name: "Location Explorer Agent",
      description:
        "Agent that finds underutilized commercial properties and recommends reuse strategies from zoning regulations, building data and regression models, with interactive Folium maps.",
      skills: ["Python", "Machine Learning", "Folium", "Docker"],
    },
  ],
  experience: [
    {
      company: "Motive (Remote)",
      title: "AI/ML Engineer",
      dateRange: "Mar 2026 - Jun 2026",
      bullets: [
        "Engineered scalable AI inference platforms with Kubernetes and NVIDIA Triton, reducing inference costs by 15× and improving throughput by 10×",
        "Implemented real-time observability with Grafana and Prometheus across distributed inference workloads",
      ],
    },
    {
      company: "Zoneomics, Pakistan",
      title: "AI/ML Engineer",
      dateRange: "Mar 2023 - Mar 2026",
      bullets: [
        "Architected Agentic AI and RAG applications using LangChain, LangGraph, Python and n8n, automating 35% of manual research and lookup workflows",
        "Engineered a QGIS plugin automating raster-to-vector boundary extraction with 98% accuracy, eliminating a recurring PKR 1,000/city manual processing cost",
        "Engineered and deployed scalable FastAPI microservices on Docker and Kubernetes, powering enterprise-scale AI/ML workloads",
      ],
    },
    {
      company: "Capital University of Science & Technology (CUST), Islamabad",
      title: "Deep Learning Researcher",
      dateRange: "Jul 2022 - Mar 2023",
      bullets: [
        "Proposed a Contrastive Unpaired Translation (CUTv2T) approach for visible-to-thermal facial image translation, designed to work on unpaired training data",
      ],
    },
  ],
  education: [
    {
      school: "Capital University of Science & Technology (CUST), Islamabad",
      degree: "M.S. Electrical Engineering (AI Specialization)",
      dateRange: "2019 - 2022",
      achievements: [
        "Research on contrastive unpaired visible-to-thermal facial image translation",
      ],
    },
    {
      school: "The University of Lahore, Islamabad",
      degree: "B.S. Electrical Engineering",
      dateRange: "2014 - 2018",
      achievements: [],
    },
    {
      school: "Certifications",
      degree: "Professional Certifications",
      dateRange: "2023 - 2026",
      achievements: [
        "Certified Artificial Intelligence Developer, PIAIC (2023)",
        "Data Engineering and Spark Foundations for AI and ML, Coursera (2026)",
        "Deploying Deep Learning: Quantization, Serving, and Edge AI, Coursera (2026)",
      ],
    },
  ],
};
